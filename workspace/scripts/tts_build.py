#!/usr/bin/env python3
"""TTS builder cho 90+:
1. Ưu tiên API OpenAI-compatible nếu có VNTTS_API_KEY (VNTTS_BASE_URL mặc định https://tts.vutrongkhai.com/v1, model vieneu-tts, giọng Hải Đăng)
2. Nếu đặt TTS_URL: gọi dịch vụ TTS HTTP riêng
3. Fallback: VieNeu local -> edge-tts (vi-VN-NamMinhNeural)
Usage: tts_build.py <script.md> <outdir> <phon.json>
Output: outdir/voice.wav + outdir/timeline.json"""
import sys, re, json, subprocess, os, urllib.request, numpy as np, wave

md, out, ph = sys.argv[1:4]
os.makedirs(os.path.join(out, 'tmp'), exist_ok=True)
P = json.load(open(ph, encoding='utf-8'))
L = [m.group(1) for l in open(md, encoding='utf-8') for m in [re.match(r'\d+\. (.*)', l.strip())] if m]

ENGINE = os.environ.get('TTS_ENGINE', '').lower()
EDGE_VOICE = os.environ.get('EDGE_VOICE', 'vi-VN-NamMinhNeural')
VNTTS_API_KEY = os.environ.get('VNTTS_API_KEY', '').strip()
VNTTS_BASE_URL = (os.environ.get('VNTTS_BASE_URL') or 'https://tts.vutrongkhai.com/v1').strip().rstrip('/')
VNTTS_MODEL = (os.environ.get('VNTTS_MODEL') or 'vieneu-tts').strip()
VNTTS_VOICE = (os.environ.get('VNTTS_VOICE') or 'Hải Đăng').strip()
V = None

def to_pcm_wav(src_audio: str, out_wav: str) -> None:
  subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src_audio, '-ac', '1', '-ar', '24000', '-sample_fmt', 's16', out_wav], check=True)
  if os.path.exists(src_audio) and src_audio != out_wav:
    os.remove(src_audio)

def synth_vntts_api(text: str, out_wav: str) -> None:
  raw = out_wav + '.raw'
  payload = json.dumps({
    'model': VNTTS_MODEL,
    'voice': VNTTS_VOICE,
    'input': text,
    'response_format': 'wav',
  }).encode('utf-8')
  req = urllib.request.Request(
    f'{VNTTS_BASE_URL}/audio/speech',
    data=payload,
    headers={
      'Authorization': f'Bearer {VNTTS_API_KEY}',
      'Content-Type': 'application/json',
      'User-Agent': '90plus-tts/1.0',
    },
  )
  with urllib.request.urlopen(req, timeout=120) as resp:
    open(raw, 'wb').write(resp.read())
  to_pcm_wav(raw, out_wav)

def synth_edge(text: str, out_wav: str) -> None:
  mp3 = out_wav + '.mp3'
  subprocess.run([sys.executable, '-m', 'edge_tts', '--voice', EDGE_VOICE, '--text', text, '--write-media', mp3], check=True)
  to_pcm_wav(mp3, out_wav)

def synth_line(text: str, out_wav: str) -> None:
  global V
  import time
  if VNTTS_API_KEY and ENGINE != 'edge':
    last_err = None
    for attempt in range(5):
      try:
        synth_vntts_api(text, out_wav)
        time.sleep(0.5)
        return
      except Exception as e:
        last_err = e
        print(f'[WARN] VNTTS API attempt {attempt+1}/5 failed ({e}), retrying...', file=sys.stderr)
        time.sleep(5 * (attempt + 1))
    print(f'[WARN] VNTTS API failed after 5 attempts ({last_err}), falling back...', file=sys.stderr)
  if os.environ.get('TTS_URL'):
    subprocess.run([
      'curl', '-sS', '-X', 'POST', os.environ['TTS_URL'],
      '-H', 'Content-Type: application/json',
      '-d', json.dumps({'text': text, 'voice': VNTTS_VOICE, 'style': 'doc_truyen'}),
      '-o', out_wav
    ], check=True)
    return
  if ENGINE == 'edge':
    synth_edge(text, out_wav)
    return
  try:
    if V is None:
      from vieneu import Vieneu
      V = Vieneu()
    V.save(V.infer(text, voice=VNTTS_VOICE, style='doc_truyen'), out_wav)
  except ImportError:
    synth_edge(text, out_wav)

segs = []
sr = None
for i, t in enumerate(L):
  for a, b in sorted(P.items(), key=lambda x: -len(x[0])):
    t = t.replace(a, b)
  f = os.path.join(out, 'tmp', f'c{i:02d}.wav')
  if not os.path.exists(f):
    synth_line(t, f)
  w = wave.open(f)
  sr = w.getframerate()
  x = np.frombuffer(w.readframes(w.getnframes()), np.int16)
  w.close()
  nz = np.where(np.abs(x) >= 300)[0]
  x = x[nz[0]:nz[-1] + 1] if len(nz) else x
  segs.append(x)

gap = np.zeros(int(sr * 0.32), np.int16)
T = []
pos = 0
buf = []
for x in segs:
  T.append([round(pos / sr, 3), round((pos + len(x)) / sr, 3)])
  buf += [x, gap]
  pos += len(x) + len(gap)

y = np.concatenate(buf)
raw_wav = os.path.join(out, 'tmp', 'raw.wav')
w = wave.open(raw_wav, 'wb')
w.setnchannels(1)
w.setsampwidth(2)
w.setframerate(sr)
w.writeframes(y.tobytes())
w.close()

subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw_wav, '-af', 'atempo=1.15', os.path.join(out, 'voice.wav')], check=True)
json.dump(T, open(os.path.join(out, 'timeline.json'), 'w', encoding='utf-8'))
print(len(T), 'lines', round(pos / sr / 1.15, 1), 's')
