#!/usr/bin/env python3
"""90+ Daily Football Scoreboard Card Generator & Facebook Album Publisher.

Fetches finished matches from ESPN's public soccer scoreboard API (no API key needed),
renders 1080x1080 90+ matchday cards via headless Chrome, and publishes multi-photo
album posts to the 90+ Facebook Page.

Usage:
  python3 workspace/scripts/score_update.py [--date YYYYMMDD] [--dry-run] [--out-dir DIR]
"""
import argparse
import base64
import datetime
import html
import json
import os
import shutil
import subprocess
import sys
import tempfile
from collections import OrderedDict
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests

REPO_ROOT = Path(__file__).resolve().parents[2]
LOGO_PATH = REPO_ROOT / "workspace" / "remotion" / "public" / "mu" / "logo.png"
STATE_PATH = REPO_ROOT / "workspace" / "scores" / "posted_ids.json"

# Tracked leagues in display priority order
LEAGUES = [
    {
        "slug": "uefa.champions",
        "key": "ucl",
        "name_vi": "CHAMPIONS LEAGUE",
        "title_vi": "KẾT QUẢ LƯỢT TRẬN CHAMPIONS LEAGUE RẠNG SÁNG NAY! 🏆⚽",
        "hashtags": "#90plus #ChampionsLeague #CupC1 #BongDa",
        "accent": "#2563EB",
        "vietnam_only": False,
    },
    {
        "slug": "uefa.europa",
        "key": "uel",
        "name_vi": "EUROPA LEAGUE",
        "title_vi": "KẾT QUẢ LƯỢT TRẬN EUROPA LEAGUE RẠNG SÁNG NAY! 🔥⚽",
        "hashtags": "#90plus #EuropaLeague #CupC2 #BongDa",
        "accent": "#EA580C",
        "vietnam_only": False,
    },
    {
        "slug": "eng.1",
        "key": "epl",
        "name_vi": "NGOẠI HẠNG ANH",
        "title_vi": "KẾT QUẢ NGOẠI HẠNG ANH RẠNG SÁNG NAY! 🔥⚽",
        "hashtags": "#90plus #NgoaiHangAnh #PremierLeague #BongDa",
        "accent": "#7C3AED",
        "vietnam_only": False,
    },
    {
        "slug": "esp.1",
        "key": "laliga",
        "name_vi": "LA LIGA",
        "title_vi": "KẾT QUẢ LA LIGA RẠNG SÁNG NAY! 🇪🇸⚽",
        "hashtags": "#90plus #LaLiga #BongDaTayBanNha #BongDa",
        "accent": "#DC2626",
        "vietnam_only": False,
    },
    {
        "slug": "ita.1",
        "key": "seriea",
        "name_vi": "SERIE A",
        "title_vi": "KẾT QUẢ SERIE A RẠNG SÁNG NAY! 🇮🇹⚽",
        "hashtags": "#90plus #SerieA #BongDaY #BongDa",
        "accent": "#0284C7",
        "vietnam_only": False,
    },
    {
        "slug": "ger.1",
        "key": "bundesliga",
        "name_vi": "BUNDESLIGA",
        "title_vi": "KẾT QUẢ BUNDESLIGA RẠNG SÁNG NAY! 🇩🇪⚽",
        "hashtags": "#90plus #Bundesliga #BongDaDuc #BongDa",
        "accent": "#B91C1C",
        "vietnam_only": False,
    },
    # Vietnam National Team across major international competitions
    {
        "slug": "fifa.friendly",
        "key": "vietnam",
        "name_vi": "ĐỘI TUYỂN VIỆT NAM",
        "title_vi": "KẾT QUẢ TRẬN ĐẤU ĐỘI TUYỂN VIỆT NAM! 🇻🇳🔥",
        "hashtags": "#90plus #DoiTuyenVietNam #VietNam #BongDaVietNam",
        "accent": "#DA251D",
        "vietnam_only": True,
    },
    {
        "slug": "fifa.worldq.afc",
        "key": "vietnam",
        "name_vi": "ĐỘI TUYỂN VIỆT NAM",
        "title_vi": "KẾT QUẢ TRẬN ĐẤU ĐỘI TUYỂN VIỆT NAM! 🇻🇳🔥",
        "hashtags": "#90plus #DoiTuyenVietNam #VietNam #BongDaVietNam",
        "accent": "#DA251D",
        "vietnam_only": True,
    },
    {
        "slug": "aff.championship",
        "key": "vietnam",
        "name_vi": "ĐỘI TUYỂN VIỆT NAM",
        "title_vi": "KẾT QUẢ TRẬN ĐẤU ĐỘI TUYỂN VIỆT NAM! 🇻🇳🔥",
        "hashtags": "#90plus #DoiTuyenVietNam #VietNam #ASEANCup",
        "accent": "#DA251D",
        "vietnam_only": True,
    },
    {
        "slug": "afc.asian.cup",
        "key": "vietnam",
        "name_vi": "ĐỘI TUYỂN VIỆT NAM",
        "title_vi": "KẾT QUẢ TRẬN ĐẤU ĐỘI TUYỂN VIỆT NAM! 🇻🇳🔥",
        "hashtags": "#90plus #DoiTuyenVietNam #VietNam #AsianCup",
        "accent": "#DA251D",
        "vietnam_only": True,
    },
]

FINISHED_STATES = {"STATUS_FULL_TIME", "STATUS_FINAL", "STATUS_FINAL_AET", "STATUS_FINAL_PEN"}


def load_state() -> Dict[str, str]:
    if STATE_PATH.exists():
        try:
            data = json.loads(STATE_PATH.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                return data
        except Exception:
            pass
    return {}


def save_state(state: Dict[str, str]) -> None:
    cutoff = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=45)).strftime("%Y-%m-%d")
    pruned = {k: v for k, v in state.items() if v >= cutoff}
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(pruned, indent=2, sort_keys=True), encoding="utf-8")


def clamp_hex_for_dark_bg(raw_color: Optional[str], fallback: str) -> str:
    """Ensure a team's hex color is rich & dark enough so white text/logos pop cleanly."""
    if not raw_color:
        return fallback
    c = raw_color.strip().lstrip("#")
    if len(c) != 6:
        return fallback
    try:
        r, g, b = int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16)
    except ValueError:
        return fallback
    # Relative luminance
    lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
    if lum > 0.62:
        # Very light / white kit (e.g. Real Madrid, Tottenham) -> darken smoothly
        scale = 0.36
        r, g, b = int(r * scale), int(g * scale), int(b * scale)
        # Add subtle cool navy tint if nearly neutral gray
        if max(r, g, b) - min(r, g, b) < 12:
            r, g, b = 28, 42, 78
    elif lum < 0.08:
        r, g, b = min(255, r + 26), min(255, g + 28), min(255, b + 36)
    return f"#{r:02x}{g:02x}{b:02x}"


def fetch_image_data_uri(url: str) -> str:
    if not url:
        return ""
    try:
        r = requests.get(url, timeout=15)
        if r.ok and r.content:
            ctype = r.headers.get("Content-Type", "image/png").split(";")[0]
            b64 = base64.b64encode(r.content).decode("ascii")
            return f"data:{ctype};base64,{b64}"
    except Exception:
        pass
    return ""


def load_local_logo_uri() -> str:
    if LOGO_PATH.exists():
        b64 = base64.b64encode(LOGO_PATH.read_bytes()).decode("ascii")
        return f"data:image/png;base64,{b64}"
    return ""


def is_vietnam_team(team: Dict[str, Any]) -> bool:
    name = (team.get("displayName") or "").lower()
    short = (team.get("shortDisplayName") or "").lower()
    abbr = (team.get("abbreviation") or "").upper()
    return "vietnam" in name or "vietnam" in short or "việt nam" in name or abbr == "VIE"


def extract_goalscorers(comp: Dict[str, Any], home_id: str, away_id: str) -> Tuple[List[str], List[str]]:
    """Group goalscorers by player name per team: ['Mbappé 2\', 19\'', 'Gyökeres 38\' (P)']."""
    home_goals: OrderedDict[str, List[str]] = OrderedDict()
    away_goals: OrderedDict[str, List[str]] = OrderedDict()

    for d in comp.get("details") or []:
        if not d.get("scoringPlay"):
            continue
        team_id = str((d.get("team") or {}).get("id", ""))
        athletes = d.get("athletesInvolved") or []
        player = athletes[0].get("shortName") or athletes[0].get("displayName") if athletes else "Goal"
        # Keep surname / concise name if overly long
        if len(player) > 18 and " " in player:
            parts = player.split()
            player = f"{parts[0][0]}. {parts[-1]}"
        minute = (d.get("clock") or {}).get("displayValue", "").strip()
        suffix = ""
        if d.get("penaltyKick"):
            suffix = " (P)"
        elif d.get("ownGoal"):
            suffix = " (OG)"
        entry = f"{minute}{suffix}".strip()
        target = home_goals if team_id == home_id else away_goals if team_id == away_id else None
        if target is not None:
            target.setdefault(player, []).append(entry)

    fmt_home = [f"{p} {', '.join(ms)}" for p, ms in home_goals.items()]
    fmt_away = [f"{p} {', '.join(ms)}" for p, ms in away_goals.items()]
    return fmt_home, fmt_away


def fetch_matches_for_league(league: Dict[str, Any], dates: List[str]) -> List[Dict[str, Any]]:
    matches: List[Dict[str, Any]] = []
    seen_ids = set()
    for dstr in dates:
        url = f"https://site.api.espn.com/apis/site/v2/sports/soccer/{league['slug']}/scoreboard?dates={dstr}"
        try:
            r = requests.get(url, timeout=20)
            if not r.ok:
                continue
            data = r.json()
        except Exception as e:
            print(f"[WARN] ESPN fetch failed for {league['slug']} ({dstr}): {e}", file=sys.stderr)
            continue

        for ev in data.get("events") or []:
            eid = str(ev.get("id", ""))
            if not eid or eid in seen_ids:
                continue
            comps = ev.get("competitions") or []
            if not comps:
                continue
            comp = comps[0]
            status_obj = (comp.get("status") or {}).get("type") or {}
            status_name = status_obj.get("name", "")
            if not status_obj.get("completed") and status_name not in FINISHED_STATES:
                continue

            competitors = comp.get("competitors") or []
            home = next((c for c in competitors if c.get("homeAway") == "home"), None)
            away = next((c for c in competitors if c.get("homeAway") == "away"), None)
            if not home or not away:
                continue

            h_team = home.get("team") or {}
            a_team = away.get("team") or {}

            if league["vietnam_only"] and not (is_vietnam_team(h_team) or is_vietnam_team(a_team)):
                continue

            seen_ids.add(eid)
            h_scorers, a_scorers = extract_goalscorers(comp, str(h_team.get("id", "")), str(a_team.get("id", "")))

            # Handle penalty shootout note if any
            pen_note = ""
            if home.get("shootoutScore") is not None and away.get("shootoutScore") is not None:
                pen_note = f"PEN {home['shootoutScore']}–{away['shootoutScore']}"

            status_badge = "FT"
            if status_name == "STATUS_FINAL_AET":
                status_badge = "AET"
            elif status_name == "STATUS_FINAL_PEN":
                status_badge = pen_note or "PEN"

            ev_date = ev.get("date", "")
            matches.append(
                {
                    "id": eid,
                    "league_key": league["key"],
                    "league_name": league["name_vi"],
                    "league_title": league["title_vi"],
                    "league_hashtags": league["hashtags"],
                    "league_accent": league["accent"],
                    "date_iso": ev_date,
                    "status_badge": status_badge,
                    "home_name": h_team.get("shortDisplayName") or h_team.get("displayName") or "Home",
                    "away_name": a_team.get("shortDisplayName") or a_team.get("displayName") or "Away",
                    "home_score": str(home.get("score", "0")),
                    "away_score": str(away.get("score", "0")),
                    "home_logo": h_team.get("logo") or "",
                    "away_logo": a_team.get("logo") or "",
                    "home_color": clamp_hex_for_dark_bg(h_team.get("color"), "#1E3A5F"),
                    "away_color": clamp_hex_for_dark_bg(a_team.get("color"), "#7F1D1D"),
                    "home_scorers": h_scorers,
                    "away_scorers": a_scorers,
                    "home_winner": bool(home.get("winner")),
                    "away_winner": bool(away.get("winner")),
                }
            )
    return matches


def build_card_html(m: Dict[str, Any], logo90_uri: str, date_label: str) -> str:
    home_logo_uri = fetch_image_data_uri(m["home_logo"])
    away_logo_uri = fetch_image_data_uri(m["away_logo"])

    max_scorers = max(len(m["home_scorers"]), len(m["away_scorers"]), 1)
    scorer_font = 25 if max_scorers <= 4 else (21 if max_scorers <= 6 else 18)

    def render_scorers(items: List[str], align: str) -> str:
        if not items:
            return f'<div class="scorer-empty" style="text-align:{align}">—</div>'
        rows = "".join(f'<div class="scorer-line">{html.escape(s)}</div>' for s in items[:8])
        return f'<div class="scorer-list" style="text-align:{align};font-size:{scorer_font}px">{rows}</div>'

    h_win_cls = "winner" if m["home_winner"] else ""
    a_win_cls = "winner" if m["away_winner"] else ""

    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,500;0,700;0,800;0,900;1,700&family=JetBrains+Mono:wght@700;800&display=swap" rel="stylesheet">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1080px;
    height: 1080px;
    overflow: hidden;
    font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: #0D1117;
    color: #FFFFFF;
  }}
  .card {{
    position: relative;
    width: 1080px;
    height: 1080px;
    overflow: hidden;
    background: {m['away_color']};
  }}
  /* Diagonal club-color split */
  .bg-left {{
    position: absolute;
    inset: 0;
    background: {m['home_color']};
    clip-path: polygon(0 0, 58% 0, 42% 100%, 0 100%);
  }}
  /* Vignette + readability overlay */
  .bg-scrim {{
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 50% 42%, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.62) 88%),
      linear-gradient(180deg, rgba(10,12,18,0.68) 0%, rgba(10,12,18,0.18) 32%, rgba(10,12,18,0.82) 74%, rgba(8,10,15,0.96) 100%);
  }}
  /* 90+ Halftone dot texture */
  .halftone {{
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255,255,255,0.12) 2px, transparent 2.2px);
    background-size: 24px 24px;
    opacity: 0.55;
  }}
  /* Subtle pitch geometry watermark */
  .pitch-wm {{
    position: absolute;
    inset: 0;
    opacity: 0.14;
  }}
  /* Top bar */
  .top-bar {{
    position: absolute;
    top: 48px;
    left: 56px;
    right: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 5;
  }}
  .league-pill {{
    display: inline-flex;
    align-items: center;
    gap: 14px;
    background: rgba(12, 15, 22, 0.84);
    border-left: 8px solid {m['league_accent']};
    padding: 14px 28px;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    font-size: 28px;
    letter-spacing: 3px;
    text-transform: uppercase;
    box-shadow: 0 10px 28px rgba(0,0,0,0.4);
  }}
  .logo90 {{
    width: 96px;
    height: 96px;
    border-radius: 50%;
    box-shadow: 0 8px 24px rgba(0,0,0,0.55);
  }}
  /* Main scoreboard row */
  .board {{
    position: absolute;
    top: 230px;
    left: 48px;
    right: 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 5;
  }}
  .team-col {{
    width: 340px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }}
  .crest-ring {{
    width: 224px;
    height: 224px;
    border-radius: 50%;
    background: rgba(255,255,255,0.12);
    border: 4px solid rgba(255,255,255,0.28);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 18px 42px rgba(0,0,0,0.48);
    margin-bottom: 24px;
  }}
  .team-col.winner .crest-ring {{
    border-color: #FBBF24;
    box-shadow: 0 0 36px rgba(251, 191, 36, 0.42), 0 18px 42px rgba(0,0,0,0.48);
  }}
  .crest-img {{
    width: 164px;
    height: 164px;
    object-fit: contain;
    filter: drop-shadow(0 6px 12px rgba(0,0,0,0.35));
  }}
  .team-name {{
    font-size: 36px;
    font-weight: 800;
    line-height: 1.18;
    text-shadow: 0 4px 16px rgba(0,0,0,0.65);
    max-width: 330px;
  }}
  .score-col {{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 280px;
    margin-top: -54px;
  }}
  .ft-pill {{
    background: #C62828;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    font-size: 24px;
    letter-spacing: 4px;
    padding: 8px 24px;
    border-radius: 999px;
    margin-bottom: 18px;
    box-shadow: 0 8px 20px rgba(198,40,40,0.45);
  }}
  .score-digits {{
    display: flex;
    align-items: center;
    gap: 20px;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    font-size: 132px;
    line-height: 1;
    text-shadow: 0 10px 30px rgba(0,0,0,0.7);
  }}
  .score-dash {{
    color: rgba(255,255,255,0.55);
    font-size: 96px;
  }}
  /* Scorers panel */
  .scorers-box {{
    position: absolute;
    left: 56px;
    right: 56px;
    bottom: 108px;
    min-height: 230px;
    max-height: 285px;
    background: rgba(12, 15, 22, 0.78);
    border: 2px solid rgba(255,255,255,0.14);
    border-radius: 20px;
    padding: 26px 40px;
    display: grid;
    grid-template-columns: 1fr 2px 1fr;
    gap: 28px;
    align-items: center;
    z-index: 5;
  }}
  .divider {{
    width: 2px;
    height: 100%;
    background: linear-gradient(180deg, transparent, rgba(255,255,255,0.28), transparent);
  }}
  .scorer-list {{
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-weight: 700;
    color: #F3F4F6;
    line-height: 1.32;
  }}
  .scorer-empty {{
    font-size: 28px;
    color: rgba(255,255,255,0.3);
    font-weight: 700;
  }}
  /* Footer */
  .footer {{
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 76px;
    background: #0A0C10;
    border-top: 2px solid rgba(255,255,255,0.12);
    padding: 0 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 22px;
    letter-spacing: 3px;
    color: #9CA3AF;
    z-index: 6;
  }}
  .footer-brand {{ color: #FFFFFF; }}
  .footer-brand span {{ color: #EF4444; }}
</style>
</head>
<body>
  <div class="card">
    <div class="bg-left"></div>
    <div class="halftone"></div>
    <svg class="pitch-wm" viewBox="0 0 1080 1080">
      <line x1="540" y1="0" x2="540" y2="1080" stroke="#FFFFFF" stroke-width="4" />
      <circle cx="540" cy="430" r="180" fill="none" stroke="#FFFFFF" stroke-width="4" />
      <circle cx="540" cy="430" r="10" fill="#FFFFFF" />
    </svg>
    <div class="bg-scrim"></div>

    <div class="top-bar">
      <div class="league-pill">{html.escape(m['league_name'])}</div>
      {f'<img class="logo90" src="{logo90_uri}" />' if logo90_uri else ''}
    </div>

    <div class="board">
      <div class="team-col {h_win_cls}">
        <div class="crest-ring">
          {f'<img class="crest-img" src="{home_logo_uri}" />' if home_logo_uri else ''}
        </div>
        <div class="team-name">{html.escape(m['home_name'])}</div>
      </div>

      <div class="score-col">
        <div class="ft-pill">{html.escape(m['status_badge'])}</div>
        <div class="score-digits">
          <span>{html.escape(m['home_score'])}</span>
          <span class="score-dash">-</span>
          <span>{html.escape(m['away_score'])}</span>
        </div>
      </div>

      <div class="team-col {a_win_cls}">
        <div class="crest-ring">
          {f'<img class="crest-img" src="{away_logo_uri}" />' if away_logo_uri else ''}
        </div>
        <div class="team-name">{html.escape(m['away_name'])}</div>
      </div>
    </div>

    <div class="scorers-box">
      {render_scorers(m['home_scorers'], 'right')}
      <div class="divider"></div>
      {render_scorers(m['away_scorers'], 'left')}
    </div>

    <div class="footer">
      <div class="footer-brand">90<span>+</span> · BÊN KIA BẢNG TỶ SỐ</div>
      <div>KẾT QUẢ · {html.escape(date_label)}</div>
    </div>
  </div>
</body>
</html>
"""


def find_chrome() -> str:
    for candidate in ("google-chrome", "google-chrome-stable", "chromium-browser", "chromium"):
        p = shutil.which(candidate)
        if p:
            return p
    raise RuntimeError("No Chrome/Chromium binary found for HTML-to-PNG rendering")


def render_html_to_png(chrome_bin: str, html_str: str, out_png: Path) -> None:
    out_png.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as tf:
        tf.write(html_str)
        html_path = tf.name
    try:
        cmd = [
            chrome_bin,
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--disable-dev-shm-usage",
            "--hide-scrollbars",
            "--window-size=1080,1080",
            "--force-device-scale-factor=1",
            "--virtual-time-budget=3500",
            f"--screenshot={out_png}",
            f"file://{html_path}",
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if res.returncode != 0 or not out_png.exists():
            raise RuntimeError(f"Chrome render failed ({res.returncode}): {res.stderr[:400]}")
    finally:
        try:
            os.unlink(html_path)
        except OSError:
            pass


def publish_facebook_album(page_id: str, page_token: str, api_ver: str, photo_paths: List[Path], caption: str) -> Dict[str, Any]:
    media_ids: List[str] = []
    photo_url = f"https://graph.facebook.com/{api_ver}/{page_id}/photos"
    for p in photo_paths:
        with open(p, "rb") as f:
            r = requests.post(
                photo_url,
                data={"published": "false", "access_token": page_token},
                files={"source": (p.name, f, "image/png")},
                timeout=120,
            )
        if not r.ok:
            raise RuntimeError(f"FB photo upload failed ({r.status_code}): {r.text[:400]}")
        media_ids.append(r.json()["id"])

    feed_url = f"https://graph.facebook.com/{api_ver}/{page_id}/feed"
    payload: Dict[str, str] = {"message": caption, "access_token": page_token}
    for idx, mid in enumerate(media_ids):
        payload[f"attached_media[{idx}]"] = json.dumps({"media_fbid": mid})

    r = requests.post(feed_url, data=payload, timeout=120)
    if not r.ok:
        raise RuntimeError(f"FB album feed post failed ({r.status_code}): {r.text[:400]}")
    post_id = r.json().get("id", "")
    return {"post_id": post_id, "url": f"https://facebook.com/{post_id}", "photos": len(media_ids)}


def build_album_caption(group_matches: List[Dict[str, Any]]) -> str:
    first = group_matches[0]
    lines = [first["league_title"], ""]
    for m in group_matches:
        lines.append(f"⚽ {m['home_name']} {m['home_score']} - {m['away_score']} {m['away_name']}")
    lines.append("")
    lines.append("Anh em ấn tượng nhất với trận đấu nào đêm qua? Bình luận bên dưới nhé! 👇")
    lines.append("")
    lines.append(first["league_hashtags"])
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--date", default="", help="Specific date YYYYMMDD (UTC). Empty = auto yesterday+today UTC.")
    parser.add_argument("--dry-run", action="store_true", help="Render PNGs only, do not post to Facebook or update posted_ids.json.")
    parser.add_argument("--out-dir", default=str(REPO_ROOT / "workspace" / "scores" / "out"), help="Output directory for PNGs.")
    args = parser.parse_args()

    now_utc = datetime.datetime.now(datetime.timezone.utc)
    now_vn = now_utc + datetime.timedelta(hours=7)
    date_label = now_vn.strftime("%d/%m/%Y")

    if args.date:
        dates = [args.date.strip()]
        try:
            dt = datetime.datetime.strptime(args.date.strip(), "%Y%m%d")
            date_label = dt.strftime("%d/%m/%Y")
        except ValueError:
            pass
    else:
        today_str = now_utc.strftime("%Y%m%d")
        yest_str = (now_utc - datetime.timedelta(days=1)).strftime("%Y%m%d")
        dates = [yest_str, today_str]

    state = {} if args.dry_run else load_state()
    grouped: OrderedDict[str, List[Dict[str, Any]]] = OrderedDict()

    for lg in LEAGUES:
        found = fetch_matches_for_league(lg, dates)
        for m in found:
            if not args.dry_run and m["id"] in state:
                continue
            grouped.setdefault(m["league_key"], []).append(m)

    total_matches = sum(len(v) for v in grouped.values())
    if total_matches == 0:
        print(json.dumps({"ok": True, "posted": [], "message": "No new finished matches found."}, ensure_ascii=False))
        return

    chrome_bin = find_chrome()
    logo90_uri = load_local_logo_uri()
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    page_id = os.environ.get("FB_PAGE_ID", "").strip()
    page_token = os.environ.get("FB_PAGE_TOKEN", "").strip()
    api_ver = os.environ.get("FB_API", "v21.0").strip()

    results = []
    today_iso = now_utc.strftime("%Y-%m-%d")

    for lkey, matches in grouped.items():
        # Facebook albums work best up to 10 photos per post; chunk if > 10
        for chunk_idx in range(0, len(matches), 10):
            chunk = matches[chunk_idx : chunk_idx + 10]
            photo_paths: List[Path] = []
            for m in chunk:
                png_path = out_dir / f"{lkey}_{m['id']}.png"
                html_str = build_card_html(m, logo90_uri, date_label)
                render_html_to_png(chrome_bin, html_str, png_path)
                photo_paths.append(png_path)
                print(f"[RENDER] {png_path.name}: {m['home_name']} {m['home_score']}-{m['away_score']} {m['away_name']}", file=sys.stderr)

            caption = build_album_caption(chunk)
            if args.dry_run:
                results.append({"league": lkey, "dry_run": True, "photos": [str(p) for p in photo_paths], "caption": caption})
            else:
                if not page_id or not page_token:
                    raise RuntimeError("Missing FB_PAGE_ID or FB_PAGE_TOKEN")
                pub = publish_facebook_album(page_id, page_token, api_ver, photo_paths, caption)
                for m in chunk:
                    state[m["id"]] = today_iso
                results.append({"league": lkey, **pub})

    if not args.dry_run:
        save_state(state)

    print(json.dumps({"ok": True, "total_matches": total_matches, "results": results}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
