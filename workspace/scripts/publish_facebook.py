#!/usr/bin/env python3
"""Facebook Page 90 Plus.
Usage: publish_facebook.py video.mp4 post.json [reel|video|auto] [scheduled_unix_ts]
Mặc định: video ≤ 90 s → Reels, dài hơn → video thường (/videos).
Reads FB_PAGE_ID / FB_PAGE_TOKEN / FB_API from env vars first, or ~/90plus/secrets/facebook.env."""
import json, os, sys, time, subprocess, requests

env_file = os.path.expanduser('~/90plus/secrets/facebook.env')
file_env = dict(l.strip().split('=', 1) for l in open(env_file, encoding='utf-8') if '=' in l and not l.startswith('#')) if os.path.exists(env_file) else {}
PAGE = (os.environ.get('FB_PAGE_ID') or file_env['FB_PAGE_ID']).strip()
TOKEN = (os.environ.get('FB_PAGE_TOKEN') or file_env['FB_PAGE_TOKEN']).strip()
V = (os.environ.get('FB_API') or file_env.get('FB_API', 'v21.0')).strip()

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


def check_fb(resp, step):
    if not resp.ok:
        raise RuntimeError(f'Facebook {step} HTTP {resp.status_code}: {resp.text[:500]}')
    return resp


if mode == 'reel':
    G = f'https://graph.facebook.com/{V}/{PAGE}/video_reels'
    r = requests.post(G, data={'upload_phase': 'start', 'access_token': TOKEN}, timeout=60)
    if r.ok:
        vid = r.json()['video_id']
        with open(video, 'rb') as f:
            check_fb(
                requests.post(
                    f'https://rupload.facebook.com/video-upload/{V}/{vid}',
                    data=f,
                    headers={'Authorization': f'OAuth {TOKEN}', 'offset': '0', 'file_size': str(size)},
                    timeout=1800,
                ),
                'reel-upload',
            )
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
        check_fb(requests.post(G, data=finish_data, timeout=60), 'reel-finish')
    else:
        print(f'[WARN] video_reels start failed ({r.status_code}): {r.text[:400]} — trying /videos fallback...', file=sys.stderr)
        mode = 'video'

if mode != 'reel':  # resumable upload cho video dài / fallback
    G = f'https://graph-video.facebook.com/{V}/{PAGE}/videos'
    s = check_fb(requests.post(G, data={'upload_phase': 'start', 'file_size': size, 'access_token': TOKEN}, timeout=60), 'video-start').json()
    sid, vid, start, end = s['upload_session_id'], s['video_id'], int(s['start_offset']), int(s['end_offset'])
    with open(video, 'rb') as f:
        while start < end:
            f.seek(start)
            chunk = f.read(end - start)
            r = check_fb(
                requests.post(
                    G,
                    data={'upload_phase': 'transfer', 'upload_session_id': sid, 'start_offset': start, 'access_token': TOKEN},
                    files={'video_file_chunk': ('chunk', chunk)},
                    timeout=600,
                ),
                'video-transfer',
            ).json()
            start, end = int(r['start_offset']), int(r['end_offset'])
    fin = {'upload_phase': 'finish', 'upload_session_id': sid, 'title': title, 'description': desc, 'access_token': TOKEN}
    if sched:
        fin['published'] = 'false'
        fin['scheduled_publish_time'] = str(sched)
    check_fb(requests.post(G, data=fin, timeout=60), 'video-finish')

url = f'https://facebook.com/reel/{vid}/' if mode == 'reel' else f'https://facebook.com/{PAGE}/videos/{vid}/'
print(json.dumps({'platform': 'facebook', 'mode': mode, 'id': vid, 'url': url, 'scheduled': bool(sched)}))
