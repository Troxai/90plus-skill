#!/usr/bin/env python3
"""TTS builder cho 90+:
- Mặc định: VieNeu local (~/VieNeu-TTS/.venv/bin/python scripts/tts_build.py ...)
- Nếu đặt TTS_URL: gọi dịch vụ TTS HTTP riêng
- Nếu đặt TTS_ENGINE=edge (hoặc không có VieNeu trên Linux/Cloud): tự dùng edge-tts (vi-VN-NamMinhNeural)
Usage: tts_build.py <script.md> <outdir> <phon.json>
Output: outdir/voice.wav + outdir/timeline.json"""
import sys, re, json, subprocess, os, numpy as np, wave

md, out, ph = sys.argv[1:4]
os.makedirs(os.path.join(out, 'tmp'), exist_ok=True)
P = json.load(open(ph, encoding='utf-8'))
L = [m.group(1) for l in open(md, encoding='utf-8') for m in [re.match(r'\d+\. (.*)', l.strip())] if m]

ENGINE = os.environ.get('TTS_ENGINE', '').lower()
EDGE_VOICE = os.environ.get('EDGE_VOICE', 'vi-VN-NamMinhNeural')
V = None

def synth_edge(text: str, out_wav: str) -> None:
  mp3 = out_wav + '.mp3'
  subprocess.run([sys.executable, '-m', 'edge_tts', '--voice', EDGE_VOICE, '--text', text, '--write-media', mp3], check=True)
  subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-ar', '24000', '-sample_fmt', 's16', out_wav], check=True)
  if os.path.exists(mp3):
    os.remove(mp3)

def synth_line(text: str, out_wav: str) -> None:
  global V
  if os.environ.get('TTS_URL'):
    subprocess.run([
      'curl', '-sS', '-X', 'POST', os.environ['TTS_URL'],
      '-H', 'Content-Type: application/json',
      '-d', json.dumps({'text': text, 'voice': 'Hải Đăng', 'style': 'doc_truyen'}),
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
    V.save(V.infer(text, voice='Hải Đăng', style='doc_truyen'), out_wav)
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
