#!/usr/bin/env python3
"""TikTok Content Posting API uploader (90plus).
Supports:
  1. Draft/Inbox mode (works immediately on Sandbox & Unaudited apps with `video.upload` scope):
     Video is pushed directly to TikTok app Inbox/Drafts on the user's phone!
  2. Public Direct Post mode (when Production app is approved with `video.publish` scope).

Env vars (from GitHub Secrets or ~/90plus/secrets/tiktok.env):
  TIKTOK_CLIENT_KEY
  TIKTOK_CLIENT_SECRET
  TIKTOK_REFRESH_TOKEN   (valid 365 days; automatically refreshed into 24h access_token on every run)
  TIKTOK_ACCESS_TOKEN    (optional fallback if no refresh token)

Usage:
  publish_tiktok.py <video.mp4> <post.json> [draft|public]
  publish_tiktok.py --exchange-code <code> <redirect_uri>
"""
import json, math, os, sys, time, requests

TOKEN_URL = "https://open.tiktokapis.com/v2/oauth/token/"
INBOX_INIT_URL = "https://open.tiktokapis.com/v2/post/publish/inbox/video/init/"
DIRECT_INIT_URL = "https://open.tiktokapis.com/v2/post/publish/video/init/"
STATUS_URL = "https://open.tiktokapis.com/v2/post/publish/status/fetch/"


def load_env():
    env = dict(os.environ)
    p = os.path.expanduser("~/90plus/secrets/tiktok.env")
    if os.path.exists(p):
        for line in open(p, encoding="utf-8"):
            if "=" in line and not line.strip().startswith("#"):
                k, v = line.strip().split("=", 1)
                env.setdefault(k.strip(), v.strip())
    return env


def exchange_code(env, code: str, redirect_uri: str):
    r = requests.post(
        TOKEN_URL,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        data={
            "client_key": env["TIKTOK_CLIENT_KEY"].strip(),
            "client_secret": env["TIKTOK_CLIENT_SECRET"].strip(),
            "code": code.strip(),
            "grant_type": "authorization_code",
            "redirect_uri": redirect_uri.strip(),
        },
        timeout=60,
    )
    if not r.ok:
        raise RuntimeError(f"TikTok token exchange HTTP {r.status_code}: {r.text[:500]}")
    data = r.json()
    if "access_token" not in data:
        raise RuntimeError(f"TikTok token exchange error: {json.dumps(data)}")
    return data


def get_access_token(env) -> str:
    refresh = env.get("TIKTOK_REFRESH_TOKEN", "").strip()
    if refresh:
        r = requests.post(
            TOKEN_URL,
            headers={"Content-Type": "application/x-www-form-urlencoded"},
            data={
                "client_key": env["TIKTOK_CLIENT_KEY"].strip(),
                "client_secret": env["TIKTOK_CLIENT_SECRET"].strip(),
                "grant_type": "refresh_token",
                "refresh_token": refresh,
            },
            timeout=60,
        )
        if not r.ok:
            raise RuntimeError(f"TikTok refresh HTTP {r.status_code}: {r.text[:500]}")
        data = r.json()
        if "access_token" not in data:
            raise RuntimeError(f"TikTok refresh error: {json.dumps(data)}")
        return data["access_token"]
    tok = env.get("TIKTOK_ACCESS_TOKEN", "").strip()
    if not tok:
        raise RuntimeError("Missing TIKTOK_REFRESH_TOKEN or TIKTOK_ACCESS_TOKEN")
    return tok


def upload_video(video_path: str, post_path: str, mode: str = "draft"):
    env = load_env()
    token = get_access_token(env)
    post = json.load(open(post_path, encoding="utf-8"))
    size = os.path.getsize(video_path)

    # TikTok FILE_UPLOAD chunk rules:
    # - Single chunk if <= 64MB
    # - If > 64MB: chunk_size in [5MB, 64MB], total_chunk_count = floor(size / chunk_size),
    #   and the final chunk absorbs the trailing remainder (up to 128MB).
    if size <= 64 * 1024 * 1024:
        chunk_size = size
        total_chunks = 1
    else:
        chunk_size = 10 * 1024 * 1024
        total_chunks = size // chunk_size

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json; charset=UTF-8",
    }

    if mode == "public":
        title = (post.get("title", "") + " " + " ".join(f"#{h.lstrip('#')}" for h in post.get("hashtags", [])))[:2200]
        payload = {
            "post_info": {
                "title": title,
                "privacy_level": "PUBLIC_TO_EVERYONE",
                "disable_duet": False,
                "disable_comment": False,
                "disable_stitch": False,
            },
            "source_info": {
                "source": "FILE_UPLOAD",
                "video_size": size,
                "chunk_size": chunk_size,
                "total_chunk_count": total_chunks,
            },
        }
        init_url = DIRECT_INIT_URL
    else:
        payload = {
            "source_info": {
                "source": "FILE_UPLOAD",
                "video_size": size,
                "chunk_size": chunk_size,
                "total_chunk_count": total_chunks,
            }
        }
        init_url = INBOX_INIT_URL

    r = requests.post(init_url, headers=headers, json=payload, timeout=60)
    if not r.ok:
        raise RuntimeError(f"TikTok init HTTP {r.status_code}: {r.text[:500]}")
    res = r.json()
    if res.get("error", {}).get("code") not in (None, "ok"):
        raise RuntimeError(f"TikTok init API error: {json.dumps(res, ensure_ascii=False)}")

    publish_id = res["data"]["publish_id"]
    upload_url = res["data"]["upload_url"]

    with open(video_path, "rb") as f:
        for i in range(total_chunks):
            start = i * chunk_size
            f.seek(start)
            read_len = (size - start) if (i == total_chunks - 1) else chunk_size
            chunk = f.read(read_len)
            end = start + len(chunk) - 1
            ur = requests.put(
                upload_url,
                data=chunk,
                headers={
                    "Content-Type": "video/mp4",
                    "Content-Length": str(len(chunk)),
                    "Content-Range": f"bytes {start}-{end}/{size}",
                },
                timeout=600,
            )
            if not ur.ok:
                raise RuntimeError(f"TikTok chunk {i+1}/{total_chunks} HTTP {ur.status_code}: {ur.text[:400]}")

    # Poll status
    status = "PROCESSING_UPLOAD"
    last_data = {}
    for _ in range(30):
        sr = requests.post(STATUS_URL, headers=headers, json={"publish_id": publish_id}, timeout=30)
        if sr.ok:
            last_data = sr.json().get("data", {})
            status = last_data.get("status", status)
            if status in ("SEND_TO_USER_INBOX", "PUBLISH_COMPLETE", "FAILED"):
                break
        time.sleep(5)

    print(json.dumps({
        "platform": "tiktok",
        "mode": mode,
        "publish_id": publish_id,
        "status": status,
        "fail_reason": last_data.get("fail_reason", ""),
    }, ensure_ascii=False))
    if status == "FAILED":
        sys.exit(1)


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "--exchange-code":
        env = load_env()
        out = exchange_code(env, sys.argv[2], sys.argv[3])
        # Never print raw secret in CI logs unless explicitly requested; write to local file if needed
        print(json.dumps({"ok": True, "open_id": out.get("open_id"), "scope": out.get("scope"), "expires_in": out.get("expires_in"), "refresh_expires_in": out.get("refresh_expires_in")}))
    else:
        video = sys.argv[1]
        post = sys.argv[2]
        mode = sys.argv[3] if len(sys.argv) > 3 else "draft"
        upload_video(video, post, mode)
