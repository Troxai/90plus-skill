# Skill "90+" — video bóng đá kiểu poster cắt dán cho Claude Code (macOS)

Skill `90plus-video-cutout-poster` giúp Claude Code làm video **phân tích và kể chuyện bóng đá** theo phong cách **poster đỏ–đen cắt dán trên nền giấy**:
- Bản dài **16:9** (1920×1080) và bản dọc **9:16** (1080×1920) cho Shorts, Reels, TikTok.
- Nghiên cứu báo trong và ngoài nước, kịch bản có nguồn, chọn 1 trong 10 khung sườn của các video nhiều view.
- Giọng **"Hải Đăng"** (VieNeu trên máy), nhân vật poster tạo bằng **Google Flow**, tách nền bằng **rembg**.
- Dựng **Remotion**: mũi tên chấm, vòng tròn màu, số khổng lồ (BigNum), sơ đồ chiến thuật 3D, biểu đồ dữ liệu, giải phẫu chấn thương, SFX tự tổng hợp.

Khác với skill tài chính (chạy tự động theo giờ), skill này **làm cùng người dùng**: Claude gửi hướng kịch bản để duyệt, rồi bản nháp 540p, duyệt xong mới render Full HD và đăng.

---

## 1. Yêu cầu máy

| | Tối thiểu | Khuyên dùng |
|---|---|---|
| Máy | Mac chip Apple M1 | M2/M3/M4 |
| RAM | 16 GB | 32 GB |
| Ổ trống | 30 GB | 50 GB+ (SSD) |

Cần thêm:
- Tài khoản **Claude** (Pro/Max).
- Tài khoản **Google** có gói **Google AI Pro**, để tạo ảnh trong Google Flow.
- **VieNeu-TTS** đã cài ở `~/VieNeu-TTS`.
- Kênh YouTube và Facebook Page (chỉ cần khi muốn đăng bằng script).

---

## 2. Cài đặt (1 lệnh)

```bash
git clone https://github.com/Troxai/90plus-skill.git ~/90plus-skill
cd ~/90plus-skill && bash install.sh
```

`install.sh` tự làm hết các việc sau:
- Cài Homebrew, Node, Python 3.12, ffmpeg, jq, pipx, Chrome, Claude Code.
- Cài thư viện Python và **rembg**.
- Kiểm VieNeu.
- Chép skill vào `~/.claude/skills/90plus-video-cutout-poster`.
- Tạo thư mục làm việc `~/90plus` gồm dự án Remotion có sẵn 5 khuôn mẫu, script, từ điển phiên âm và bài mẫu.
- Chạy `npm install`, kiểm TypeScript và render thử.

Chạy lại bao nhiêu lần cũng được. Script không ghi đè cấu hình, `secrets/` hay các video đã làm. **Muốn cập nhật skill:** `cd ~/90plus-skill && git pull && bash install.sh`.

### Giọng đọc (VieNeu)
Skill chạy `~/VieNeu-TTS/.venv/bin/python scripts/tts_build.py …` với giọng **"Hải Đăng"**, style `doc_truyen`, tốc độ ×1,15. Nếu VieNeu cài chỗ khác:
```bash
ln -s /duong/dan/VieNeu-TTS ~/VieNeu-TTS
~/VieNeu-TTS/.venv/bin/python -c "import vieneu; print('VieNeu OK')"
```
Nghe thử giọng với bài mẫu:
```bash
cd ~/90plus && ~/VieNeu-TTS/.venv/bin/python scripts/tts_build.py vi-du/bai-mau/voice.md vi-du/bai-mau/voice vi-du/bai-mau/phon.json
open vi-du/bai-mau/voice/voice.wav
```

---

## 3. Cấu trúc sau khi cài

```
~/.claude/skills/90plus-video-cutout-poster/
  SKILL.md                    quy trình đầy đủ: nghiên cứu → kịch bản → giọng → ảnh → dựng → âm thanh → render
  10_KHUNG_SUON_SCRIPT.md     10 khung kịch bản (MEZZALA, Tifo, Athletic Interest…)
~/90plus/
  config/env                  đường dẫn Chrome, profile Flow, tỉ lệ ảnh
  secrets/                    key YouTube/Facebook/Telegram (tự tạo)
  remotion/                   dự án Remotion
    src/MUL.tsx               khuôn bản dài 16:9
    src/MU2.tsx               khuôn bản dọc 9:16
    src/MUT.tsx               phân tích chiến thuật (sân 3D, chấm cầu thủ, đường chuyền)
    src/MUV.tsx               đồ hoạ dữ liệu (FormChart, Radar, ShotMap, PassNet, Heat)
    src/MUI.tsx               giải thích chấn thương (X-quang, kính lúp)
    src/CRV.tsx               ví dụ video dọc hoàn chỉnh có BigNum
    src/Thumbs.tsx            khuôn thumbnail
    public/                   giấy nền, texture, logo, nhân vật mẫu
  template/                   bản gốc các khuôn + sfx_lib.py, sfx_mix.py
  scripts/                    flow_generate, flow_login, tts_build, chroma_key, publish_youtube/facebook…
  mau-giong/TU_DIEN_PHIEN_AM.md   cách đọc tên cầu thủ, CLB
  anh-that/                   thư viện ảnh tự xây dần (minh-hoa/, canh/, _cutout/)
  vi-du/bai-mau/              voice.md, phon.json, prompts.json, post.json mẫu
  <chu-de>/                   mỗi video 1 thư mục: kịch bản, giọng, ảnh, bản nháp, bản final
```

Xem trước các khuôn: `cd ~/90plus/remotion && npx remotion studio`, trình duyệt sẽ mở Remotion Studio.

---

## 4. Thiết lập lần đầu

### 4.1 Đăng nhập Google Flow (bắt buộc)
```bash
cd ~/90plus && node scripts/flow_login.mjs
```
Đăng nhập Google (gói AI Pro) trong cửa sổ Chrome rồi **đóng cửa sổ**. Tạo thử ảnh bài mẫu:
```bash
cd ~/90plus && node scripts/flow_generate.mjs vi-du/bai-mau/prompts.json vi-du/bai-mau/anh
```
Mỗi prompt ra 2 ảnh `<id>_0.jpg`, `<id>_1.jpg`. Ảnh dọc 9:16 là mặc định. Muốn ảnh cảnh nền 16:9 thì chạy `FLOW_RATIO=16:9 node scripts/flow_generate.mjs …`.

### 4.2 Key đăng bài (tuỳ chọn)
Đặt vào `~/90plus/secrets/` rồi chạy `chmod 600 ~/90plus/secrets/*`:
- **`youtube_client.json`**: Google Cloud Console → bật YouTube Data API v3 → OAuth client ID loại *Desktop app*. Lần đăng đầu, trình duyệt mở ra để đăng nhập kênh, script tự tạo `youtube_token.json`.
- **`facebook.env`**:
  ```
  FB_PAGE_ID=123456789012345
  FB_PAGE_TOKEN=EAAG...      # Page token dài hạn (pages_manage_posts, publish_video)
  FB_API=v21.0
  ```
- **`telegram.env`** (tuỳ chọn, gửi bản nháp về điện thoại): `TG_BOT_TOKEN=…`, `TG_CHAT_ID=…`.

Kiểm key: `cd ~/90plus && python3 scripts/check_auth.py`. Kết quả in ra tên kênh YouTube và tên Page.

### 4.3 Thay thương hiệu
- Logo: `~/90plus/remotion/public/mu/logo.png` (tròn, ~512px).
- Câu khung kết, tên kênh: tìm chữ "90+" và "bên kia bảng tỷ số" trong `src/MUL.tsx` và `src/MU2.tsx`.

---

## 5. Cách dùng

Mở Claude Code **trong thư mục `~/90plus`**: app Claude Desktop → tab **Code** → chọn `~/90plus`, hoặc Terminal: `cd ~/90plus && claude`.

Nhắn bằng lời thường, ví dụ:
- *"Làm video 90+ về Pochettino ở Man Utd, bản dọc ~90 giây"*
- *"Làm bản dài 16:9 phân tích vì sao Arsenal thua phạt góc"*
- *"Giải thích chấn thương dây chằng chéo của Kvaratskhelia"*

Quy trình Claude sẽ làm (có điểm dừng để bạn duyệt ★):

| Bước | Claude làm | Bạn làm |
|---|---|---|
| 1. Nghiên cứu | Đọc nhiều báo, lập bảng sự kiện có nguồn | — |
| 2. Hướng kịch bản ★ | Gửi khung định dùng, nhận định chính, bằng chứng, câu hook | Đồng ý hoặc sửa |
| 3. Kịch bản | Viết bảng `Lời đọc / Hình` trong `~/90plus/<chu-de>/` | Duyệt |
| 4. Giọng | `tts_build.py` (VieNeu "Hải Đăng"), phiên âm tên theo từ điển | Nghe thử tên lạ |
| 5. Ảnh | Tạo nhân vật, cảnh, đạo cụ bằng Flow, tách nền rembg | — |
| 6. Dựng + SFX | Copy khuôn MUL/MU2 thành `src/<EP>.tsx`, dựng, trộn âm | — |
| 7. Bản nháp ★ | Render 540p (`--scale=0.5`) | Xem, góp ý |
| 8. Final | Render 1080p (`--crf=18`), viết caption `post.json` | Duyệt |
| 9. Đăng | `publish_youtube.py` + `publish_facebook.py` | Đăng TikTok tay |

Lệnh tay hay dùng:
```bash
cd ~/90plus/remotion
npx remotion studio                                              # xem và chỉnh trực quan
npx remotion render <ID> out/<ep>_nhap.mp4 --gl=angle --scale=0.5   # nháp 540p
npx remotion render <ID> out/<ep>.mp4 --gl=angle --crf=18           # final 1080p
cd ~/90plus
python3 scripts/publish_youtube.py <chu-de>/<video>.mp4 <chu-de>/post.json
python3 scripts/publish_facebook.py <chu-de>/<video>.mp4 <chu-de>/post.json      # ≤90s tự lên Reels, dài hơn đăng video thường
```
Mẫu `post.json`: `vi-du/bai-mau/post.json`. Video dọc ≤ 3 phút thì thêm `#Shorts` vào mô tả YouTube.

---

## 6. Mẹo
- **Tên riêng đọc sai** thì thêm vào `phon.json` của bài và vào `mau-giong/TU_DIEN_PHIEN_AM.md`. Viết âm tiết cách nhau, không gạch nối: "Bờ ru nô Phéc nan đét".
- **Thư viện nhân vật**: ảnh đã tách nền đẹp thì lưu vào `anh-that/_cutout/<ten>_full.png` để dùng lại, đỡ tốn lượt Flow.
- **Flow**: không chạy 2 lệnh `flow_generate` cùng lúc. Logo ✦ ở góc ảnh thì crop `crop=iw*0.94:ih*0.94:0:0`.
- **Ảnh người thật**: skill không tải ảnh hay footage người thật từ web và không tạo ảnh giả như thật. Nhân vật là **tranh poster** nhìn rõ là tranh, và khung cuối ghi "hình minh hoạ".

---

## 7. Xử lý lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Flow exit 3 / cần đăng nhập | `node scripts/flow_login.mjs` |
| Flow từ chối mọi prompt | Hết lượt hoặc bị giới hạn tạm thời. Đợi vài giờ. Bỏ tên người thật khỏi prompt, chỉ tả ngoại hình |
| Ảnh ra tỉ lệ sai | Đặt `FLOW_RATIO=9:16` hoặc `16:9` ngay trước lệnh |
| `ModuleNotFoundError: vieneu` | Kiểm `~/VieNeu-TTS/.venv` (mục 2) |
| `rembg: command not found` | `pipx ensurepath`, mở lại Terminal |
| Render báo 404 ảnh | Ảnh chưa nằm trong `remotion/public/<ep>/` đúng tên |
| YouTube `invalid_grant` | Xoá `secrets/youtube_token.json`, đăng lại để đăng nhập lại |
| Facebook `OAuthException` | Page token hết hạn, lấy token mới |

Kiểm tra nhanh:
```bash
cd ~/90plus/remotion && npx tsc --noEmit -p . && npx remotion still src/index.ts MUL out/test.png --frame=60
```

---

Repo **không chứa** key, token hay mật khẩu. Không bao giờ commit thư mục `secrets/`.
