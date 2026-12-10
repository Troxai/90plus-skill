#!/usr/bin/env python3
"""Facebook Page 90 Plus.
Usage: publish_facebook.py video.mp4 post.json [reel|video|auto] [scheduled_unix_ts]
Mặc định: video ≤ 90 s → Reels, dài hơn → video thường (/videos).
Reads FB_PAGE_ID / FB_PAGE_TOKEN / FB_API from env vars first, or ~/90plus/secrets/facebook.env."""
import json, os, sys, time, subprocess, requests

env_file = os.path.expanduser('~/90plus/secrets/facebook.env')
file_env = dict(l.strip().split('=', 1) for l in open(env_file, encoding='utf-8') if '=' in l and not l.startswith('#')) if os.path.exists(env_file) else {}
PAGE = os.environ.get('FB_PAGE_ID') or file_env['FB_PAGE_ID']
TOKEN = os.environ.get('FB_PAGE_TOKEN') or file_env['FB_PAGE_TOKEN']
V = os.environ.get('FB_API') or file_env.get('FB_API', 'v21.0')

video = sys.argv[1]
post = json.load(open(sys.argv[2], encoding='utf-8'))
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], capture_output=True, text=True).stdout or 0)
mode_arg = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] else 'auto'
mode = ('reel' if dur <= 90 else 'video') if mode_arg == 'auto' else mode_arg
sched = sys.argv[4] if len(sys.argv) > 4 and sys.argv[4] else os.environ.get('FB_SCHEDULE_TIME', '').strip()

fb = post.get('facebook', {})
desc = fb.get('description', post.get('description', '') + '\n' + ' '.join(post.get('hashtags', [])))
title = fb.get('title', post.get('title', ''))
size = os.path.getsize(video)

if mode == 'reel':
    G = f'https://graph.facebook.com/{V}/{PAGE}/video_reels'
    r = requests.post(G, data={'upload_phase': 'start', 'access_token': TOKEN}, timeout=60)
    r.raise_for_status()
    vid = r.json()['video_id']
    with open(video, 'rb') as f:
        requests.post(f'https://rupload.facebook.com/video-upload/{V}/{vid}', data=f, headers={'Authorization': f'OAuth {TOKEN}', 'offset': '0', 'file_size': str(size)}, timeout=1800).raise_for_status()
    finish_data = {
        'upload_phase': 'finish',
        'video_id': vid,
        'video_state': 'SCHEDULED' if sched else 'PUBLISHED',
        'description': desc,
        'title': title,
        'access_token': TOKEN,
    }
    if sched:
        finish_data['scheduled_publish_time'] = str(sched)
    requests.post(G, data=finish_data, timeout=60).raise_for_status()
else:
    G = f'https://graph-video.facebook.com/{V}/{PAGE}/videos'
    s = requests.post(G, data={'upload_phase': 'start', 'file_size': size, 'access_token': TOKEN}, timeout=60)
    s.raise_for_status()
    s = s.json()
    sid, vid, start, end = s['upload_session_id'], s['video_id'], int(s['start_offset']), int(s['end_offset'])
    with open(video, 'rb') as f:
        while start < end:
            f.seek(start)
            chunk = f.read(end - start)
            r = requests.post(G, data={'upload_phase': 'transfer', 'upload_session_id': sid, 'start_offset': start, 'access_token': TOKEN}, files={'video_file_chunk': ('c', chunk)}, timeout=600)
            r.raise_for_status()
            start, end = int(r.json()['start_offset']), int(r.json()['end_offset'])
    finish_data = {
        'upload_phase': 'finish',
        'upload_session_id': sid,
        'title': title,
        'description': desc,
        'published': 'false' if sched else 'true',
        'access_token': TOKEN,
    }
    if sched:
        finish_data['scheduled_publish_time'] = str(sched)
    requests.post(G, data=finish_data, timeout=120).raise_for_status()

s = {}
for _ in range(40):
    s = requests.get(f'https://graph.facebook.com/{V}/{vid}', params={'fields': 'status,permalink_url', 'access_token': TOKEN}, timeout=30).json()
    if s.get('status', {}).get('video_status') in ('ready', 'published', 'scheduled') or s.get('permalink_url'):
        break
    time.sleep(15)
p = s.get('permalink_url', '')
print(json.dumps({'platform': 'facebook', 'mode': mode, 'id': vid, 'scheduled': sched, 'url': ('https://facebook.com' + p) if p.startswith('/') else p}))
