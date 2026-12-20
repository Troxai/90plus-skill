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
                    "league_slug": league["slug"],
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


_BAD_PHOTO_KEYWORDS = (
    # Logos, graphics, icons, placeholders
    "logo", "favicon", "default", "placeholder", "avatar", "icon",
    "crest", "badge", "emblem", "shield", "flag", "lineup", "formation",
    "infographic", "scorecard", "graphic", "banner", "template",
    # Watermarked stock sites
    "shutterstock", "alamy", "istockphoto", "dreamstime", "123rf",
    "depositphotos", "vecteezy",
    # Empty stadium / pitch / venue shots (we want players in action)
    "stadium", "arena", "venue", "pitch", "empty-seats", "empty_seats",
    "stands", "tribune", "exterior", "aerial", "drone", "mestalla",
    "red-bull-arena", "floodlight", "turf",
)

_TEAM_ALIASES: Dict[str, List[str]] = {
    "cologne": ["cologne", "koln", "fc koln"],
    "rb leipzig": ["leipzig", "rb leipzig"],
    "bayern munich": ["bayern"],
    "borussia dortmund": ["dortmund", "bvb"],
    "bayer leverkusen": ["leverkusen"],
    "eintracht frankfurt": ["frankfurt"],
    "hamburger sv": ["hamburg", "hsv"],
    "hamburg": ["hamburg", "hsv"],
    "real sociedad": ["sociedad"],
    "atletico madrid": ["atletico"],
    "athletic club": ["athletic", "bilbao"],
    "inter milan": ["inter"],
    "ac milan": ["milan"],
    "manchester united": ["man united", "manchester united", "man utd"],
    "manchester city": ["man city", "manchester city"],
    "tottenham hotspur": ["tottenham", "spurs"],
    "newcastle united": ["newcastle"],
    "west ham united": ["west ham"],
    "wolverhampton wanderers": ["wolves", "wolverhampton"],
    "nottingham forest": ["forest", "nottingham"],
    "paris saint-germain": ["psg", "paris"],
}

_BROWSER_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}


def _strip_accents(text: str) -> str:
    import unicodedata

    nfkd = unicodedata.normalize("NFKD", text or "")
    return "".join(ch for ch in nfkd if not unicodedata.combining(ch)).lower()


def _team_match_tokens(team_name: str) -> List[str]:
    norm = _strip_accents(team_name).strip()
    if not norm:
        return []
    if norm in _TEAM_ALIASES:
        return _TEAM_ALIASES[norm]
    tokens = [norm]
    parts = [p for p in norm.split() if len(p) >= 3 and p not in ("fc", "cf", "sc", "sv", "rb", "ac", "as", "real", "club", "de", "la", "el")]
    if parts:
        tokens.append(parts[-1])
        if parts[0] != parts[-1]:
            tokens.append(parts[0])
    return list(dict.fromkeys(tokens))


def _is_bad_photo(url: str, meta_text: str = "") -> bool:
    u = (url or "").lower()
    if not u.startswith(("http://", "https://")):
        return True
    if u.endswith((".svg", ".gif", ".ico")):
        return True
    combined = f"{u} {_strip_accents(meta_text)}"
    return any(kw in combined for kw in _BAD_PHOTO_KEYWORDS)


def _validate_image_url(url: str, headers: Dict[str, str], min_bytes: int = 35_000) -> bool:
    if _is_bad_photo(url):
        return False
    try:
        ir = requests.get(url, headers=headers, timeout=10)
        ctype = ir.headers.get("Content-Type", "").lower()
        if (
            ir.ok
            and len(ir.content) >= min_bytes
            and "image/" in ctype
            and "svg" not in ctype
            and "gif" not in ctype
        ):
            return True
    except Exception:
        pass
    return False


def _extract_og_image(article_url: str, headers: Dict[str, str]) -> str:
    """Fetch a news article URL and extract its og:image / twitter:image meta tag."""
    import re
    import urllib.parse

    # Unwrap Bing News redirect URL (?url=...)
    parsed = urllib.parse.urlparse(article_url)
    qs = urllib.parse.parse_qs(parsed.query)
    if "url" in qs and qs["url"]:
        article_url = qs["url"][0]

    try:
        r = requests.get(article_url, headers=headers, timeout=12, allow_redirects=True)
        if not r.ok:
            return ""
        text = r.text[:60_000]
    except Exception:
        return ""

    for pat in (
        r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\'](https?://[^"\']+)["\']',
        r'<meta[^>]+content=["\'](https?://[^"\']+)["\'][^>]+property=["\']og:image["\']',
        r'<meta[^>]+name=["\']twitter:image["\'][^>]+content=["\'](https?://[^"\']+)["\']',
    ):
        m = re.search(pat, text, re.IGNORECASE)
        if m:
            u = html.unescape(m.group(1)).strip()
            if _validate_image_url(u, headers):
                return u
    return ""


def _search_match_news_photo(home_name: str, away_name: str, year: str) -> str:
    """Find a real match-report article via Bing News RSS and extract its og:image."""
    import urllib.parse
    import xml.etree.ElementTree as ET

    h_tokens = _team_match_tokens(home_name)
    a_tokens = _team_match_tokens(away_name)
    bad_article_hints = (
        "prediction", "preview", "odds", "lineup", "live stream",
        "how to watch", "sofascore", "fotmob", "flashscore", "whoscored",
        "livescore", "tickets",
    )

    q = f"{home_name} {away_name} {year}"
    rss_url = f"https://www.bing.com/news/search?q={urllib.parse.quote(q)}&format=rss"
    try:
        r = requests.get(rss_url, headers=_BROWSER_HEADERS, timeout=15)
        if not r.ok:
            return ""
        root = ET.fromstring(r.content)
    except Exception:
        return ""

    items = root.findall(".//item")
    for item in items[:15]:
        title_raw = item.findtext("title") or ""
        title = _strip_accents(title_raw)
        link = (item.findtext("link") or "").strip()
        if not link:
            continue
        if any(b in title or b in link.lower() for b in bad_article_hints):
            continue
        # Ensure the news article mentions both teams (using accent-insensitive aliases)
        if h_tokens and a_tokens:
            has_h = any(t in title for t in h_tokens)
            has_a = any(t in title for t in a_tokens)
            if not (has_h and has_a):
                continue
        img_url = _extract_og_image(link, _BROWSER_HEADERS)
        if img_url:
            return img_url
    return ""


_NON_PHOTO_DOMAINS_OR_TERMS = (
    "wallpaper", "artstation", "deviantart", "pinterest", "freepik",
    "pngtree", "clipart", "vector", "illustration", "cartoon", "anime",
    "fantasy", "warrior", "spartan", "midjourney", "fc25", "fc26",
    "ea-sports", "efootball", "fifa-2", "pes-",
)


def _search_bing_images(query: str, required_tokens: Optional[List[str]] = None, max_candidates: int = 15) -> str:
    """Search Bing Images (large photos only) and return the first valid, relevant player/action photo URL."""
    import re
    import urllib.parse

    url = (
        "https://www.bing.com/images/search"
        f"?q={urllib.parse.quote(query)}"
        "&qft=+filterui:imagesize-large+filterui:photo-photo"
        "&form=IRFLTR"
    )
    try:
        r = requests.get(url, headers=_BROWSER_HEADERS, timeout=15)
        if not r.ok:
            return ""
        page_html = r.text
    except Exception:
        return ""

    # Extract each m="{...}" block safely without brittle json.loads
    blocks = re.findall(r'm="(\{[^"]*murl[^"]*\})"', page_html)
    candidates: List[Tuple[str, str]] = []
    seen = set()
    for blk in blocks[: max_candidates * 2]:
        m_u = re.search(r'murl&quot;:&quot;(https?://[^&]+?)&quot;', blk)
        if not m_u:
            continue
        u = html.unescape(m_u.group(1)).strip()
        if not u or u in seen:
            continue
        seen.add(u)
        m_t = re.search(r'&quot;t&quot;:&quot;([^&]*?)&quot;', blk)
        m_p = re.search(r'&quot;purl&quot;:&quot;([^&]*?)&quot;', blk)
        meta_text = _strip_accents(
            f"{html.unescape(m_t.group(1)) if m_t else ''} "
            f"{html.unescape(m_p.group(1)) if m_p else ''} {u}"
        )
        if any(bad in meta_text for bad in _NON_PHOTO_DOMAINS_OR_TERMS):
            continue
        if _is_bad_photo(u, meta_text):
            continue
        candidates.append((u, meta_text))

    req_toks = [_strip_accents(t) for t in (required_tokens or []) if t]
    # Pass 1: strictly require team/player token in title/page/url
    if req_toks:
        for u, meta_text in candidates[:max_candidates]:
            if any(t in meta_text for t in req_toks) and _validate_image_url(u, _BROWSER_HEADERS):
                return u

    # Pass 2: accept any football-related editorial photo
    football_hints = ("football", "soccer", "bundesliga", "laliga", "serie", "premier", "match", "goal", "player", "sport", "espn", "getty", "imago")
    for u, meta_text in candidates[:max_candidates]:
        if any(h in meta_text for h in football_hints) and _validate_image_url(u, _BROWSER_HEADERS):
            return u
    return ""


def _pick_top_scorer(m: Dict[str, Any]) -> Tuple[str, str]:
    """Return (player_name, team_name) for the most prominent goalscorer in the match."""
    import re

    candidates: List[Tuple[int, str, str]] = []
    # Prefer winning team's scorers first
    sides = (
        [(m.get("home_scorers") or [], m.get("home_name", ""), 2 if m.get("home_winner") else 1)]
        + [(m.get("away_scorers") or [], m.get("away_name", ""), 2 if m.get("away_winner") else 1)]
    )
    for scorers, team_name, team_weight in sides:
        for entry in scorers:
            if "(OG)" in entry:
                continue
            # Entry looks like "G. Mikautadze 31', 35'" or "Raphinha 1', 5'"
            name_part = re.sub(r"\s+\d+.*$", "", entry).strip()
            # Strip leading initial like "G. " so search uses surname
            name_clean = re.sub(r"^[A-Z]\.\s+", "", name_part).strip()
            if len(name_clean) < 3:
                continue
            goal_count = entry.count("'") or 1
            candidates.append((goal_count * 10 + team_weight, name_clean, team_name))

    if not candidates:
        return "", ""
    candidates.sort(key=lambda x: x[0], reverse=True)
    return candidates[0][1], candidates[0][2]


def fetch_match_photo_url(m: Dict[str, Any]) -> str:
    """Fetch a real action/celebration photo of players from the exact match."""
    league_slug = m.get("league_slug", "")
    event_id = m.get("id", "")
    home_name = m.get("home_name", "")
    away_name = m.get("away_name", "")
    year = (m.get("date_iso") or "")[:4] or "2026"
    label = f"{home_name} vs {away_name}"

    # 1. Official ESPN match summary (match-specific recap article only)
    if league_slug and event_id:
        url = f"https://site.api.espn.com/apis/site/v2/sports/soccer/{league_slug}/summary?event={event_id}"
        try:
            r = requests.get(url, timeout=15)
            if r.ok:
                data = r.json()
                article = data.get("article") or {}
                for img in article.get("images") or []:
                    u = img.get("url") or ""
                    meta = f"{img.get('name', '')} {img.get('caption', '')} {img.get('alt', '')}"
                    if u and (img.get("width") or 800) >= 600 and not _is_bad_photo(u, meta):
                        print(f"[PHOTO] {label}: ESPN article -> {u}", file=sys.stderr)
                        return u
        except Exception:
            pass

    # 2. Real match-report og:image via Bing News RSS (accent-insensitive + team aliases)
    found = _search_match_news_photo(home_name, away_name, year)
    if found:
        print(f"[PHOTO] {label}: Bing News -> {found}", file=sys.stderr)
        return found

    # 3. Bing Images: match action photo
    match_tokens = _team_match_tokens(home_name) + _team_match_tokens(away_name)
    found = _search_bing_images(f"{home_name} vs {away_name} {year} football match players", required_tokens=match_tokens)
    if found:
        print(f"[PHOTO] {label}: Bing Images (match) -> {found}", file=sys.stderr)
        return found

    # 4. Bing Images: top goalscorer action/celebration photo
    scorer_name, scorer_team = _pick_top_scorer(m)
    if scorer_name and scorer_team:
        scorer_tokens = [scorer_name] + _team_match_tokens(scorer_team)
        found = _search_bing_images(f"{scorer_name} {scorer_team} football goal celebration", required_tokens=scorer_tokens)
        if found:
            print(f"[PHOTO] {label}: Bing Images (scorer {scorer_name}) -> {found}", file=sys.stderr)
            return found

    # 5. Bing Images: winning or home team players action photo
    primary_team = away_name if m.get("away_winner") else home_name
    found = _search_bing_images(f"{primary_team} football players match {year}", required_tokens=_team_match_tokens(primary_team))
    if found:
        print(f"[PHOTO] {label}: Bing Images (team {primary_team}) -> {found}", file=sys.stderr)
        return found

    print(f"[PHOTO] {label}: FALLBACK gradient (no photo found)", file=sys.stderr)
    return ""


def build_card_html(m: Dict[str, Any], logo90_uri: str, date_label: str) -> str:
    home_logo_uri = fetch_image_data_uri(m["home_logo"])
    away_logo_uri = fetch_image_data_uri(m["away_logo"])
    photo_url = fetch_match_photo_url(m)
    photo_uri = fetch_image_data_uri(photo_url) if photo_url else ""

    max_scorers = max(len(m["home_scorers"]), len(m["away_scorers"]), 1)
    scorer_font = 24 if max_scorers <= 3 else (21 if max_scorers <= 5 else 18)

    def render_scorers(items: List[str]) -> str:
        if not items:
            return ""
        rows = "".join(f'<div class="scorer-line">{html.escape(s)}</div>' for s in items[:6])
        return f'<div class="scorer-list" style="font-size:{scorer_font}px">{rows}</div>'

    extra_badge = (
        f'<div class="extra-pill">{html.escape(m["status_badge"])}</div>'
        if m["status_badge"] != "FT"
        else ""
    )

    bg_markup = (
        f'<img class="bg-photo" src="{photo_uri}" />'
        if photo_uri
        else f'<div class="bg-fallback"><div class="bg-left"></div><div class="halftone"></div></div>'
    )

    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;700;800;900&family=JetBrains+Mono:wght@700;800&display=swap" rel="stylesheet">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1080px;
    height: 1080px;
    overflow: hidden;
    font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: #080A0F;
    color: #FFFFFF;
  }}
  .card {{
    position: relative;
    width: 1080px;
    height: 1080px;
    overflow: hidden;
    background: #080A0F;
  }}
  /* Full-bleed real match action photo */
  .bg-photo {{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    z-index: 1;
  }}
  /* Fallback club-color split when no match photo is available */
  .bg-fallback {{
    position: absolute;
    inset: 0;
    background: {m['away_color']};
    z-index: 1;
  }}
  .bg-left {{
    position: absolute;
    inset: 0;
    background: {m['home_color']};
    clip-path: polygon(0 0, 58% 0, 42% 100%, 0 100%);
  }}
  .halftone {{
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255,255,255,0.12) 2px, transparent 2.2px);
    background-size: 24px 24px;
    opacity: 0.5;
  }}
  /* Smooth bottom dark fade so upper 60% player photo stays crisp & bright */
  .scrim {{
    position: absolute;
    inset: 0;
    z-index: 2;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.28) 0%,
      rgba(0, 0, 0, 0.0) 18%,
      rgba(0, 0, 0, 0.04) 46%,
      rgba(0, 0, 0, 0.72) 66%,
      rgba(0, 0, 0, 0.94) 84%,
      rgba(0, 0, 0, 0.99) 100%
    );
  }}
  /* Top-right 90+ channel badge + subtle top-left league pill */
  .top-bar {{
    position: absolute;
    top: 36px;
    left: 44px;
    right: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 5;
  }}
  .league-pill {{
    display: inline-flex;
    align-items: center;
    background: rgba(8, 10, 15, 0.68);
    backdrop-filter: blur(6px);
    border-left: 6px solid {m['league_accent']};
    padding: 10px 22px;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    font-size: 22px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: #FFFFFF;
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
  }}
  .logo90 {{
    width: 92px;
    height: 92px;
    border-radius: 50%;
    box-shadow: 0 8px 24px rgba(0,0,0,0.6);
  }}
  /* Bottom scoreboard overlay (clean editorial style) */
  .bottom-board {{
    position: absolute;
    left: 44px;
    right: 44px;
    bottom: 48px;
    z-index: 5;
    display: grid;
    grid-template-columns: 1fr 240px 1fr;
    align-items: start;
    gap: 12px;
  }}
  .team-col {{
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }}
  .crest-circle {{
    width: 214px;
    height: 214px;
    border-radius: 50%;
    background: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 0 6px rgba(255,255,255,0.22), 0 18px 40px rgba(0,0,0,0.72);
    margin-bottom: 18px;
  }}
  .crest-img {{
    width: 158px;
    height: 158px;
    object-fit: contain;
  }}
  .team-name {{
    font-size: 38px;
    font-weight: 800;
    line-height: 1.15;
    color: #FFFFFF;
    text-shadow: 0 4px 18px rgba(0,0,0,0.9);
    margin-bottom: 8px;
    max-width: 360px;
  }}
  .scorer-list {{
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-weight: 700;
    color: #E5E7EB;
    line-height: 1.28;
    text-shadow: 0 2px 10px rgba(0,0,0,0.95);
  }}
  .score-col {{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 44px;
  }}
  .extra-pill {{
    background: #C62828;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
    font-size: 20px;
    letter-spacing: 2px;
    padding: 4px 16px;
    border-radius: 999px;
    margin-bottom: 8px;
    box-shadow: 0 4px 14px rgba(198,40,40,0.55);
  }}
  .score-digits {{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    font-family: 'Be Vietnam Pro', sans-serif;
    font-weight: 900;
    font-size: 118px;
    line-height: 1;
    color: #FFFFFF;
    text-shadow: 0 8px 28px rgba(0,0,0,0.95);
    white-space: nowrap;
  }}
  .score-dash {{
    font-size: 88px;
    color: #FFFFFF;
    opacity: 0.9;
  }}
</style>
</head>
<body>
  <div class="card">
    {bg_markup}
    <div class="scrim"></div>

    <div class="top-bar">
      <div class="league-pill">{html.escape(m['league_name'])}</div>
      {f'<img class="logo90" src="{logo90_uri}" />' if logo90_uri else ''}
    </div>

    <div class="bottom-board">
      <div class="team-col">
        <div class="crest-circle">
          {f'<img class="crest-img" src="{home_logo_uri}" />' if home_logo_uri else ''}
        </div>
        <div class="team-name">{html.escape(m['home_name'])}</div>
        {render_scorers(m['home_scorers'])}
      </div>

      <div class="score-col">
        {extra_badge}
        <div class="score-digits">
          <span>{html.escape(m['home_score'])}</span>
          <span class="score-dash">-</span>
          <span>{html.escape(m['away_score'])}</span>
        </div>
      </div>

      <div class="team-col">
        <div class="crest-circle">
          {f'<img class="crest-img" src="{away_logo_uri}" />' if away_logo_uri else ''}
        </div>
        <div class="team-name">{html.escape(m['away_name'])}</div>
        {render_scorers(m['away_scorers'])}
      </div>
    </div>
  </div>
</body>
</html>
"""


def render_cards_batch(jobs: List[Tuple[str, Path]]) -> None:
    """Render a list of (html_str, out_png) pairs cleanly via Playwright."""
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="chrome", headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        except Exception:
            browser = p.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        page = browser.new_page(viewport={"width": 1080, "height": 1080}, device_scale_factor=1)
        for html_str, out_png in jobs:
            out_png.parent.mkdir(parents=True, exist_ok=True)
            try:
                page.set_content(html_str, wait_until="networkidle", timeout=8000)
            except Exception:
                page.set_content(html_str, wait_until="domcontentloaded", timeout=8000)
            page.screenshot(path=str(out_png), type="png")
        browser.close()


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
            render_jobs: List[Tuple[str, Path]] = []
            for m in chunk:
                png_path = out_dir / f"{lkey}_{m['id']}.png"
                html_str = build_card_html(m, logo90_uri, date_label)
                render_jobs.append((html_str, png_path))
                photo_paths.append(png_path)
                print(f"[RENDER] {png_path.name}: {m['home_name']} {m['home_score']}-{m['away_score']} {m['away_name']}", file=sys.stderr)
            render_cards_batch(render_jobs)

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
