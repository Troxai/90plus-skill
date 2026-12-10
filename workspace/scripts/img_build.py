#!/usr/bin/env python3
"""Image generator + automatic green-screen chroma-key builder for 90+ channel.
Supports (in priority order via env / GitHub Secrets):
  1. GEMINI_API_KEY (Google AI Studio: gemini-2.5-flash-image / imagen-3.0-generate-002)
  2. OPENAI_API_KEY (OpenAI Images API: gpt-image-1)
  3. FAL_KEY        (fal.ai: fal-ai/flux/dev)

Usage:
  python3 workspace/scripts/img_build.py <prompts.json> <out_dir> [sizes_json]
"""
import base64, json, os, subprocess, sys, urllib.request, urllib.error
from PIL import Image

prompts_path = sys.argv[1]
out_dir = sys.argv[2]
sizes_path = sys.argv[3] if len(sys.argv) > 3 else ""

os.makedirs(out_dir, exist_ok=True)
raw_dir = os.path.join(out_dir, "_raw")
os.makedirs(raw_dir, exist_ok=True)

prompts = json.load(open(prompts_path, encoding="utf-8"))
GEMINI_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
OPENAI_KEY = os.environ.get("OPENAI_API_KEY", "").strip()
FAL_KEY = os.environ.get("FAL_KEY", "").strip()
CHROMA_SCRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "chroma_key.py")


def gen_gemini(prompt: str, dst: str) -> bool:
    if not GEMINI_KEY:
        return False
    # Try gemini-2.5-flash-image first, then imagen-3.0-generate-002
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key={GEMINI_KEY}"
    payload = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseModalities": ["IMAGE"]}
    }).encode("utf-8")
    try:
        req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        for cand in data.get("candidates", []):
            for part in cand.get("content", {}).get("parts", []):
                inline = part.get("inlineData") or part.get("inline_data")
                if inline and inline.get("data"):
                    open(dst, "wb").write(base64.b64decode(inline["data"]))
                    return True
    except Exception as e:
        print(f"[WARN] gemini-2.5-flash-image failed: {e}", file=sys.stderr)

    # Fallback: Imagen 3
    url2 = f"https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key={GEMINI_KEY}"
    payload2 = json.dumps({
        "instances": [{"prompt": prompt}],
        "parameters": {"sampleCount": 1, "aspectRatio": "9:16"}
    }).encode("utf-8")
    try:
        req = urllib.request.Request(url2, data=payload2, headers={"Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        preds = data.get("predictions", [])
        if preds and preds[0].get("bytesBase64Encoded"):
            open(dst, "wb").write(base64.b64decode(preds[0]["bytesBase64Encoded"]))
            return True
    except Exception as e:
        print(f"[WARN] imagen-3.0-generate-002 failed: {e}", file=sys.stderr)
    return False


def gen_openai(prompt: str, dst: str) -> bool:
    if not OPENAI_KEY:
        return False
    url = "https://api.openai.com/v1/images/generations"
    payload = json.dumps({
        "model": "gpt-image-1",
        "prompt": prompt,
        "size": "1024x1536",
        "quality": "medium",
    }).encode("utf-8")
    try:
        req = urllib.request.Request(url, data=payload, headers={
            "Authorization": f"Bearer {OPENAI_KEY}",
            "Content-Type": "application/json",
        })
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        b64 = data["data"][0].get("b64_json")
        if b64:
            open(dst, "wb").write(base64.b64decode(b64))
            return True
    except Exception as e:
        print(f"[WARN] OpenAI gpt-image-1 failed: {e}", file=sys.stderr)
    return False


def gen_fal(prompt: str, dst: str) -> bool:
    if not FAL_KEY:
        return False
    url = "https://fal.run/fal-ai/flux/dev"
    payload = json.dumps({
        "prompt": prompt,
        "image_size": "portrait_16_9",
        "num_images": 1,
    }).encode("utf-8")
    try:
        req = urllib.request.Request(url, data=payload, headers={
            "Authorization": f"Key {FAL_KEY}",
            "Content-Type": "application/json",
        })
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        img_url = data["images"][0]["url"]
        urllib.request.urlretrieve(img_url, dst)
        return True
    except Exception as e:
        print(f"[WARN] fal.ai failed: {e}", file=sys.stderr)
    return False


sizes = {}
if sizes_path and os.path.exists(sizes_path):
    try:
        sizes = json.load(open(sizes_path, encoding="utf-8"))
    except Exception:
        sizes = {}

for item in prompts:
    pid = item["id"]
    prompt = item["prompt"]
    out_png = os.path.join(out_dir, f"{pid}.png")
    raw_img = os.path.join(raw_dir, f"{pid}.png")

    if not os.path.exists(out_png):
        ok = gen_gemini(prompt, raw_img) or gen_openai(prompt, raw_img) or gen_fal(prompt, raw_img)
        if not ok:
            print(f"[ERROR] No image provider succeeded for {pid}. Set GEMINI_API_KEY, OPENAI_API_KEY, or FAL_KEY in GitHub Secrets.", file=sys.stderr)
            sys.exit(1)
        subprocess.run([sys.executable, CHROMA_SCRIPT, raw_img, out_png], check=True)

    im = Image.open(out_png)
    sizes[pid] = [im.width, im.height]
    print(f"Ready: {out_png} ({im.width}x{im.height})")

if sizes_path:
    os.makedirs(os.path.dirname(os.path.abspath(sizes_path)), exist_ok=True)
    json.dump(sizes, open(sizes_path, "w", encoding="utf-8"), indent=2)
    print(f"Wrote sizes to {sizes_path}")
