#!/usr/bin/env bash
# Cài skill "90plus-video-cutout-poster" (kênh bóng đá 90+) trên macOS.
# Chạy:  bash install.sh        (chạy lại nhiều lần cũng được — không ghi đè cấu hình/secrets/bài đã làm)
set -euo pipefail
REPO="$(cd "$(dirname "$0")" && pwd)"
SKILL_DIR="$HOME/.claude/skills/90plus-video-cutout-poster"
WS="$HOME/90plus"
ok()   { printf "\033[32m✔ %s\033[0m\n" "$*"; }
warn() { printf "\033[33m⚠ %s\033[0m\n" "$*"; }
step() { printf "\n\033[1m== %s\033[0m\n" "$*"; }

[[ "$(uname)" == "Darwin" ]] || warn "Script viết cho macOS — máy này không phải Mac, có thể phải sửa tay."

step "1/7 Homebrew"
if ! command -v brew >/dev/null; then
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
  [[ -x /opt/homebrew/bin/brew ]] && eval "$(/opt/homebrew/bin/brew shellenv)"
fi
ok "brew $(brew --version | head -1)"

step "2/7 Phần mềm: node, python, ffmpeg, jq, pipx, Chrome"
brew install node python@3.12 ffmpeg jq pipx git >/dev/null
[[ -d "/Applications/Google Chrome.app" ]] || brew install --cask google-chrome
command -v claude >/dev/null || npm install -g @anthropic-ai/claude-code
ok "node $(node -v), $(python3 --version), ffmpeg, Chrome, Claude Code"

step "3/7 Thư viện Python + rembg (tách nền)"
python3 -m pip install --user --break-system-packages -q pillow numpy requests \
  google-api-python-client google-auth-oauthlib google-auth-httplib2
pipx ensurepath >/dev/null 2>&1 || true
command -v rembg >/dev/null || pipx install "rembg[cli]" >/dev/null
export PATH="$HOME/.local/bin:$PATH"
ok "pillow, numpy, google-api, rembg"

step "4/7 Giọng đọc VieNeu"
if [[ -x "$HOME/VieNeu-TTS/.venv/bin/python" ]] && "$HOME/VieNeu-TTS/.venv/bin/python" -c "import vieneu" 2>/dev/null; then
  "$HOME/VieNeu-TTS/.venv/bin/pip" install -q numpy >/dev/null 2>&1 || true
  ok "VieNeu có sẵn ở ~/VieNeu-TTS"
else
  warn "Chưa thấy VieNeu ở ~/VieNeu-TTS/.venv — cài VieNeu-TTS vào đúng thư mục này (xem README mục 'Giọng đọc')."
fi

step "5/7 Chép skill vào ~/.claude/skills/90plus-video-cutout-poster"
mkdir -p "$HOME/.claude/skills"
rsync -a --delete "$REPO/90plus-video-cutout-poster/" "$SKILL_DIR/"
ok "skill đã cài"

step "6/7 Tạo workspace ~/90plus"
mkdir -p "$WS"/{config,secrets,logs,tmp,.claude,anh-that/{minh-hoa,canh,_cutout}}
chmod 700 "$WS/secrets"
rsync -a "$REPO/workspace/scripts/" "$WS/scripts/"
rsync -a --ignore-existing "$REPO/workspace/template/" "$WS/template/"
rsync -a --ignore-existing "$REPO/workspace/remotion/" "$WS/remotion/"
rsync -a --ignore-existing "$REPO/workspace/mau-giong/" "$WS/mau-giong/"
rsync -a --ignore-existing "$REPO/workspace/vi-du/" "$WS/vi-du/"
cp "$SKILL_DIR/10_KHUNG_SUON_SCRIPT.md" "$WS/"
[[ -f "$WS/config/env" ]] || cp "$REPO/workspace/config/env.example" "$WS/config/env"
[[ -f "$WS/.claude/settings.json" ]] || cp "$REPO/workspace/config/claude-settings.json" "$WS/.claude/settings.json"
[[ -f "$WS/package.json" ]] || cp "$REPO/workspace/package.json" "$WS/package.json"
chmod +x "$WS"/scripts/*.sh 2>/dev/null || true
(cd "$WS" && npm install --silent)
(cd "$WS/remotion" && npm install --silent)
ok "workspace sẵn sàng"

step "7/7 Kiểm tra"
(cd "$WS/remotion" && npx tsc --noEmit -p . >/dev/null 2>&1) && ok "TypeScript sạch" || warn "npx tsc báo lỗi — chạy tay trong ~/90plus/remotion để xem"
(cd "$WS/remotion" && npx remotion still src/index.ts MUL out/test.png --frame=60 --scale=0.25 >/dev/null 2>&1) \
  && ok "Remotion render thử OK (~/90plus/remotion/out/test.png)" || warn "Remotion render thử lỗi — chạy tay: cd ~/90plus/remotion && npx remotion still src/index.ts MUL out/test.png --frame=60"
for f in youtube_client.json facebook.env; do [[ -f "$WS/secrets/$f" ]] || warn "Thiếu ~/90plus/secrets/$f (cần để đăng bài — README mục 'Tài khoản')"; done

printf "\n\033[1mXONG.\033[0m Bước tiếp theo (README mục 4):\n"
echo "  1. Đăng nhập Google Flow:  cd ~/90plus && node scripts/flow_login.mjs"
echo "  2. Đặt key YouTube/Facebook vào ~/90plus/secrets/"
echo "  3. Mở Claude Code trong ~/90plus và nhắn: \"Làm video 90+ về <chủ đề>\""
