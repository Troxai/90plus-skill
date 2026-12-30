---
name: "90plus-video-cutout-poster"
description: "Dựng video bóng đá kênh 90+ (16:9 bản dài + 9:16 Shorts) kiểu MEZZALA: nghiên cứu báo, kịch bản có nguồn, giọng Hải Đăng, nhân vật poster đỏ–đen từ Flow, Remotion nền giấy, mũi tên chấm."
---

# Video 90+ · phong cách cutout poster 

Người dùng xưng "anh", gọi Claude là "em" (đổi theo người dùng). Kênh: **90+ · Bên kia bảng tỷ số**. Video phân tích / kể chuyện bóng đá.

## 0. Môi trường (macOS & Antigravity Cloud / Linux) — đọc trước
- **QUY TẮC BẮT BUỘC khi chạy trên Antigravity Cloud (Remote Conversations / Sandbox):**
  - **KHÔNG** chạy `install-linux.sh`, `apt-get`, `pip install`, `npm install`, `rembg`, `ffmpeg`, `tts_build.py` hay `npx remotion render` trực tiếp trong VM sandbox (VM không có mạng ngoài để tải gói).
  - **Luôn chạy theo luồng Cloud + GitHub Actions:**
    1. Nghiên cứu báo bằng tool search tích hợp sẵn, gửi anh duyệt hướng kịch bản → viết `voice.md`, `phon.json`, code Remotion `workspace/remotion/src/<EP>.tsx` và đăng ký trong `src/Root.tsx`.
    2. Tạo ảnh poster đỏ–đen trực tiếp bằng tool tạo ảnh tích hợp sẵn (`generate_image` / `image-generator`) thay cho `flow_generate.mjs`, lưu ảnh vào `workspace/remotion/public/<ep>/`.
    3. Push lên GitHub rồi chạy các bước nặng trên **GitHub Actions** qua `gh workflow run`:
       - **Tách nền / trộn SFX:** `gh workflow run media-tools.yml -f task=rembg -f input_dir=workspace/remotion/public/<ep>` (tự commit ảnh cutout về repo; hỗ trợ `rembg`, `chroma`, `sfx`).
       - **Tạo giọng Hải Đăng (VieNeu-TTS API):** `gh workflow run tts-vieneu.yml -f voice_md=<path> -f phon_json=<path>` → tải `voice.wav` + `timeline.json` bằng `gh run download`.
       - **Render video 540p / 1080p:** `gh workflow run render.yml -f composition=<ID> -f scale=0.5` (hoặc `1`) → tải `.mp4` bằng `gh run download` rồi upload thẳng lên thư mục Google Drive của Project cho anh xem.
- **Nếu chạy trên macOS (gốc):**
- Workspace: `~/90plus` (cài bằng `install.sh` của repo). Trong tài liệu này `90-plus/…` = `~/90plus/…`.
  - `template/` (MUL/MU2/MUT/MUV/MUI.tsx, sfx), `10_KHUNG_SUON_SCRIPT.md`, `mau-giong/TU_DIEN_PHIEN_AM.md`, `anh-that/` (thư viện ảnh, tự xây dần: `minh-hoa/`, `canh/`, `_cutout/`).
  - Remotion: `~/90plus/remotion`. Video mới: copy `src/MUL.tsx` (16:9) hoặc `src/MU2.tsx` (9:16) → `src/<EP>.tsx`, thêm Composition trong `src/Root.tsx`, ảnh vào `public/<ep>/`. `src/CRV.tsx` là ví dụ một video dọc hoàn chỉnh (BigNum).
  - Render: `cd ~/90plus/remotion && npx remotion render <ID> out/<ep>.mp4 --gl=angle` (macOS). Xem trước: thêm `--scale=0.5`.
- Kịch bản/nháp: `~/90plus/<chu-de>/`. Gửi người dùng duyệt ngay trong khung chat (hoặc `scripts/notify_telegram.sh "<tin>" <file>` nếu đã cấu hình Telegram).
- Giọng (VieNeu cài trên máy, giọng "Hải Đăng", style doc_truyen): viết lời đọc vào `<chu-de>/voice.md` dạng `1. câu…` mỗi dòng, phiên âm tên riêng vào `<chu-de>/phon.json` (`{"Ronaldo": "Rô nan đô"}`), rồi chạy `~/VieNeu-TTS/.venv/bin/python scripts/tts_build.py <chu-de>/voice.md <chu-de>/voice <chu-de>/phon.json` → `voice.wav` (đã cắt lặng, nối 0,32s, atempo 1.15) + `timeline.json`.
- Ảnh Flow: `node scripts/flow_generate.mjs prompts.json <thu_muc>` (prompts.json = `[{"id","prompt"}]`; với poster đỏ–đen viết tiền tố poster ngay trong prompt). Tỉ lệ: `FLOW_RATIO=16:9` cho cảnh nền, mặc định 9:16 cho nhân vật/đạo cụ (trong `config/env`). Mỗi prompt ra `<id>_0.jpg`, `<id>_1.jpg`. Exit 3 = cần đăng nhập Google (mở Chrome profile Flow, đăng nhập lại); exit 4 = giao diện Flow đổi; exit 2 = chạy lại cùng lệnh. KHÔNG chạy 2 lệnh flow cùng lúc.
- Tách nền: `rembg i -m u2net in.png out.png` (sau khi phóng ×2 Lanczos); nền trơn thì có `scripts/chroma_key.py`.
- Logo ✦ của Flow ở góc dưới phải: crop `crop=iw*0.94:ih*0.94:0:0` hoặc scale như mục 4.
- Đăng bài (sau khi người dùng duyệt):
  - **Thumbnail bắt buộc 2 tỉ lệ cho mọi tập** (**3:4 `1080×1440` cho TikTok** và **9:16 `1080×1920` cho YouTube & Facebook**) nhưng **PHẢI xoay vòng đa dạng 5 khuôn trong `Thumbs.tsx` (KHÔNG lặp khuôn của tập ngay trước để tránh cảm giác copy-paste trên lưới kênh)**, kèm đổi màu nhấn `accent` theo màu áo CLB:
    1. `navy` — Poster Navy Halftone kinh điển (nền xanh chấm + chân đen).
    2. `paper` — Bìa Tạp Chí Giấy Kem (nền giấy `#ECE8DF` + vòng tròn lớn sau nhân vật + tem đóng dấu).
    3. `bignum` — Con Số Khổng Lồ (nền than tối `#0E1015` + số đinh khổng lồ phía sau nhân vật, vd `+16`, `17`, `51M`).
    4. `versus` — Chia Đôi Đối Đầu (cắt chéo 2 mảng màu tương phản + 2 nhân vật + dấu `VS`).
    5. `tactical` — Bảng Chiến Thuật Sân Cỏ (nền xanh sân bóng `#0B241E` + đường sân & mũi tên chấm phấn trắng).
  - **YouTube & Facebook:** Tự động đăng qua GitHub Actions `.github/workflows/publish.yml` (dùng GitHub Secrets `YOUTUBE_CLIENT_JSON`, `YOUTUBE_TOKEN_JSON`, `FB_PAGE_ID`, `FB_PAGE_TOKEN` → gọi `publish_youtube.py`, `publish_facebook.py`, `set_thumbnail.py`).
  - **TikTok (Inbox/Drafts + đăng tay):** Đẩy thẳng video vào Hộp thư/Bản nháp TikTok qua `publish_tiktok.py`; đồng thời khi giao/báo kết quả đăng bài, **luôn gửi kèm thumbnail 3:4 + caption + bộ hashtag TikTok sẵn sàng copy** (và lưu vào `90plus Cloud / 06_Thumbnail-Va-Dang-Bai`).
  - **Chế độ tự chủ hoàn toàn (anh duyệt 10/12/2026):** Từ Tập 3 trở đi, **KHÔNG cần dừng chờ anh duyệt hướng kịch bản hay bản nháp 540p**. Em tự chọn 1 chủ đề bóng đá hấp dẫn nhất trong ngày (không trùng các tập đã làm: Tập 1 Arsenal phạt góc `#7`, Tập 2 Brighton Hürzeler `#1`), tự nghiên cứu nguồn uy tín, tự viết kịch bản (xoay khung sườn), tự tạo ảnh Method B phông xanh, lồng tiếng Hải Đăng, render thẳng **Full HD 1080p** (`scale=0.75` + `upscale_1080=true`), xoay khuôn thumbnail mới trong 5 mẫu `Thumbs.tsx`, tự đăng YouTube Shorts + Facebook Reels + đẩy TikTok Inbox/Drafts, lưu đủ vào `90plus Cloud` rồi gửi báo cáo trọn gói + ảnh 3:4 & caption TikTok cho anh.
- `post.json`: `{"title","description","hashtags":[…],"ai_label":false,"youtube":{"title","description","tags":[…]},"facebook":{"title","description"}}`. Video dọc ≤ 3:00 thì thêm `#Shorts` vào mô tả YouTube.

## 1. Nghiên cứu (luôn làm TRƯỚC mọi thứ)
- Đọc nhiều bài báo về chủ đề (WebSearch + WebFetch), lập bảng sự kiện có nguồn, ghi chỗ mâu thuẫn giữa các nguồn (chọn theo đa số, nói rõ).
- Lời đồn (phòng thay đồ, nội bộ) luôn quy nguồn: "theo SI…", "Roundtable cho biết…". Không kết luận thay người xem; kết bằng câu hỏi.
- Ngay trước khi render bản đăng: kiểm tra lại tin mới nhất (BXH, điểm, tình trạng HLV).

## 2. Kịch bản ★ (gửi anh duyệt)
- File `90-plus/<chu-de>/KICH_BAN_*.md`, bảng `| # | Lời đọc | Hình |`.
- Viết từ góc nhìn của một **nhà phân tích bóng đá**: đọc trận + số liệu + chiến thuật, tự rút ra nhận định của kênh (điều gì thực sự quyết định, vì sao, dư luận đánh giá sai chỗ nào). Đọc thật kỹ bài gốc (chi tiết đắt thường nằm sẵn trong số liệu) + báo nước ngoài (ESPN, Athletic, báo hai quốc gia…).
- Chọn **1 trong 10 khung sườn** hợp với câu chuyện (đầy đủ từng bước + ví dụ trong `90-plus/10_KHUNG_SUON_SCRIPT.md`, học từ 10 video nhiều view). Không lặp khung của video ngay trước; ghi tên khung đã dùng vào đầu file kịch bản.
  1. Đồng xu hai mặt (MEZZALA) — đặc điểm ai cũng nói chung chung.
  2. Chúng ta có đang hiểu sai? (MEZZALA) — cầu thủ bị đánh giá qua 1 con số; mở bằng bảng xếp hạng, "quên" người cuối.
  3. Bác bỏ một câu tuyên bố (HLV Online) — tranh cãi lâu năm; từng giai đoạn = 1 bằng chứng.
  4. Tiểu sử vòng tròn (Spiderum) — cột mốc lớn; kết quay về hình ảnh mở đầu.
  5. Nghịch lý con số (Lóng) — tài chính; chuỗi số leo thang + quy đổi dễ hình dung.
  6. Đế chế trỗi dậy & sụp đổ (SOFA Zone) — triều đại/lối chơi.
  7. Bí ẩn phá luật (Athletic Interest) — thành công trái logic; "không có X, Y, Z… vậy mà"; mảnh ghép 1-2-3.
  8. Cảnh mở đầu như phim (Sam Ellis) — bê bối/ngoài sân; tường thuật cảnh cụ thể rồi khép vòng.
  9. Một người, nhiều phiên bản (MacKelvie) — phong độ đổi theo môi trường; tách từng biến.
  10. Một câu nói mở khoá (Tifo) — giải thích chiến thuật/khái niệm qua một công cụ trung tâm.
- Điểm chung của video nhiều view: câu đầu là thứ cụ thể (số, câu nói, cảnh), không chào · câu hỏi lớn nói trong 30s · tài trợ đặt ngay sau hook · đặt tên cho thứ đang phân tích · kết bằng nhận định của kênh rồi mới hỏi bình luận.
- Trước khi viết cả bài: gửi anh một đoạn ngắn — khung định dùng + nhận định chính + 2–3 bằng chứng + câu hook. Anh đồng ý mới viết.
- Nguyên tắc giữ chân (Tifo + retention): hook bằng 1 sự thật chứng minh tiêu đề trong 10s, không chào, không bối cảnh trước · vòng lặp mở mỗi 30–60s · bất ngờ mới mỗi 20–30s · cú lật mạnh nhất ở ~2/3 · mọi con số phải có ngữ cảnh so sánh · không tin đồn · một thông điệp duy nhất · viết như nói.
- Hình phân tích phải ĐA DẠNG theo nội dung, không lặp một kiểu: thanh so sánh 2 phía, bản đồ nhiệt, vị trí trung bình động, bản đồ dứt điểm, đường việt vị động, sơ đồ đội hình + thay người, dòng thời gian lỗi (xem `src/BM8.tsx`). Vị trí minh hoạ (không phải toạ độ thật) phải ghi "minh hoạ" trên khung.
- Lời đọc nhắc vật gì thì trên hình PHẢI có vật đó (vd nói "chiếc ghế" → có ghế).
- **Độ dài kịch bản chuẩn theo tốc độ đọc tự nhiên (`PLAYBACK = 1.0`, tổng `1.15×` từ `tts_build.py`):**
  - Video dọc 9:16 (**160–180 giây**): viết **25–28 câu gọn** (~18–25 từ/câu, tổng giọng gốc ~185–200s → sau `atempo=1.15` đạt **161–174s** + 3,3s outro = **164–177s**). Tuyệt đối không viết 35–45 câu dài rồi ép tốc độ.
  - Video dài 16:9 (**6–8 phút**): cần ~75–95 câu gọn.

## 3. Giọng đọc
- **QUY TẮC KHÓA CỨNG GIỌNG ĐỌC (KHÔNG BAO GIỜ ĐỔI GIỌNG):**
  - Kênh 90+ **CHỈ dùng duy nhất giọng "Hải Đăng" (VieNeu-TTS)** qua `tts-vieneu.yml` / `scripts/tts_build.py`.
  - **CẤM TUYỆT ĐỐI** fallback sang `edge-tts` (`vi-VN-NamMinhNeural`) hay bất kỳ engine/giọng đọc nào khác. Nếu server VieNeu-TTS (`tts.vutrongkhai.com`) bị lỗi hoặc offline, **PHẢI dừng quy trình và báo anh kiểm tra/bật lại tunnel**, tuyệt đối không tự đổi giọng hay render/đăng video bằng giọng khác.
- VieNeu trên máy: `scripts/tts_build.py` (xem mục 0). Mỗi câu 1 file, cắt lặng (|s|<300), nối nghỉ 0,32s, ghi timeline T, ghép WAV.
- **QUY TẮC TỐC ĐỘ GIỌNG BẮT BUỘC (tránh đọc nhanh như rap):**
  - `tts_build.py` đã áp sẵn `ffmpeg -af atempo=1.15` lên `voice.wav` (tức **1,15×** so với giọng gốc VieNeu-TTS).
  - Trong Remotion (`<Audio playbackRate={PLAYBACK} />`), **KHÓA CỨNG `PLAYBACK = 1.0`** (`SPD = 1.15`, tối đa tuyệt đối `PLAYBACK <= 1.05`, tức tổng tốc độ không vượt quá **1,20×**).
  - **CẤM** tăng `PLAYBACK` lên `1.20–1.35` để nhồi kịch bản dài vào khung 180s Shorts. Nếu sau khi chạy `tts-vieneu.yml` thấy `voice.wav` > **176 giây**, phải **cắt gọn câu trong `voice.md`** và chạy lại TTS chứ không được đẩy `playbackRate`.
- **QUY TẮC PHIÊN ÂM BẮT BUỘC (tra trực tiếp Wikipedia trước khi viết `phon.json`):**
  - Với **mọi tên cầu thủ, HLV, CLB, sân vận động**, **BẮT BUỘC mở/tra trực tiếp trang Wikipedia tiếng Anh (`en.wikipedia.org`) để lấy phiên âm IPA bản xứ ngay đầu bài** kết hợp kiểm tra tên gọi trên **Wikipedia tiếng Việt (`vi.wikipedia.org`)** — không tự đoán phiên âm và không dựa vào các trang tổng hợp kém uy tín.
  - Viết âm tiết tiếng Việt cách nhau bằng dấu cách (không dùng gạch nối để tránh engine gộp âm). Ví dụ chuẩn: `José Mourinho` → `Giô xê Mu ri nhô` (Bồ Đào Nha, KHÔNG đọc `Hô xê`), `Real Madrid` → `Rê an Ma đrít` (KHÔNG đọc `Ri an Man rít`), `Thibaut Courtois` → `Ti bô Cuốc toa`, `Kylian Mbappé` → `Ki li an Mờ ba pê`, `Vinícius Júnior` → `Vi ni xi út Giu ni ơ`, `Arda Güler` → `A đa Gu lơ`, `Jude Bellingham` → `Giút Be linh hăm`, `Villarreal` → `Vi da rê an`, `Arsenal` → `Ác xê nan`, `Man City` → `Man Xi ti`, `Premier League` → `Pri mi ơ Lích`, `Champions League` → `Chem pi ơn Lích`.
  - Từ điển đầy đủ kèm IPA: `workspace/mau-giong/TU_DIEN_PHIEN_AM.md` — luôn đối chiếu và cập nhật khi có tên mới.

## 4. Hình ảnh (Flow / `generate_image`, phong cách poster đỏ–đen, phông xanh lá cây)
- Tiền tố prompt cố định: `Vintage screen-print poster style, two-tone duotone (deep red and black on off-white), bold graphic shapes, coarse halftone grain (clearly a printed poster artwork).`
- Nhân vật (Phương án B — chuẩn kênh 90+): **vẽ đúng ngoại hình cầu thủ/HLV thật** (gương mặt, màu da, kiểu tóc, râu, vóc dáng), mặc đúng màu áo đội và **có huy hiệu/logo CLB** trên ngực áo. Luôn dùng **nền xanh lá cây đồng nhất (`#00FF00` chroma-key green screen)** để tách nền cực sạch bằng `scripts/chroma_key.py` (tránh mất chi tiết tay áo/quần trắng): `FULL-BODY figure, head to shoes fully visible with margin. Solid bright chroma-key green background (#00FF00) with no shapes, no shadows, no text behind the figure. Vertical 9:16. Subject: …` Luôn tạo toàn thân; khi dựng tự cắt nửa người.
- Cảnh nền: chọn tỉ lệ 16:9, `No people / faces not identifiable, no text`. Đạo cụ (ghế dugout, băng đội trưởng, hợp đồng, xấp tiền, bảng chiến thuật) 9:16 nền xanh lá cây trơn `#00FF00`.
- Tải & tách nền: với ảnh phông xanh lá cây dùng `scripts/chroma_key.py` (despill xanh + crop gọn); nếu ảnh nền trơn khác thì phóng ×2 Lanczos rồi `rembg` model **u2net** (u2net_human_seg cắt hỏng tranh).
- **Chống nghẽn tạo ảnh (3 tầng ưu tiên):**
  1. **Tầng 1 — Tái sử dụng thư viện (`90plus Cloud / 04_Thu-Vien-Anh`):** Luôn kiểm tra trước xem cầu thủ/HLV đã có cutout lưu trên Drive chưa; mỗi ảnh mới tạo xong phải upload lưu vào `04_Thu-Vien-Anh` để dùng lại cho các tập sau.
  2. **Tầng 2 — Gọi `generate_image` tuần tự:** Chỉ tạo **1 ảnh/lần** (không gọi 3–4 ảnh song song) để tránh quá tải stub.
  3. **Tầng 3 — Fallback qua GitHub Actions (`.github/workflows/img-gen.yml` + `scripts/img_build.py`):** Khi `generate_image` báo `No capacity available`, chạy `gh workflow run img-gen.yml` dùng GitHub Secrets (`GEMINI_API_KEY` / `OPENAI_API_KEY` / `FAL_KEY`) → tự sinh ảnh phông xanh + tự tách nền `chroma_key.py` + commit thẳng về nhánh.
- Logo ngôi sao Gemini ở góc dưới phải ảnh nền: Bg phóng `scale(1.16+)` với `transformOrigin: 30% 30%` để đẩy ra khỏi khung.

## 5. Giới hạn an toàn
- Em KHÔNG tự tải ảnh/footage người thật có bản quyền từ web, không tạo ảnh AI giả-như-thật người thật, không xóa watermark/né Content ID. Tranh poster in lụa đỏ–đen vẽ nhân vật thật kèm logo CLB được dùng vì nhìn rõ là tranh minh hoạ; khung cuối ghi "hình minh hoạ · nguồn: …".
- Ảnh thật chỉ khi anh tự cung cấp (CC BY/BY-SA có ghi nguồn hoặc đã mua).

## 6. Dựng Remotion (16:9, 1920×1080, 30fps) — xem `template/MUL.tsx`
**Chuẩn anh duyệt 25/11/2026 (áp dụng mọi video dọc mới):**
- Số đinh của câu chuyện = `BigNum` (xem `remotion/src/CRV.tsx`): chữ số serif nghiêng khổng lồ, viền mực, nằm SAU nhân vật cutout, phóng nhẹ + trôi. Số đổi thì chữ số cuối quay kiểu đồng hồ đếm, đổi đỏ→đen; không gạch bỏ, không dùng thẻ Stat/Stamp làm số chính.
- Mọi hình là cutout nền trong suốt, mỗi cảnh một hình riêng; cầu thủ mặc đúng màu áo đội (thêm màu thứ ba vào prompt nếu đội không mặc đỏ).
- Khung kịch bản đổi luân phiên, không lặp khung của 3 video gần nhất.
Ngôn ngữ hình (bắt buộc):
- **Không dùng nền đen.** Nền giấy `#e9e9e7` + `paper.jpg` multiply 0.55. Cảnh có ảnh nền: ảnh in mờ lên giấy (opacity .38 multiply + gradient sáng bên trái cho chữ).
- Nhân vật cutout to: thường ≥60% chiều cao khung (cảnh tổng như 3 vòng tròn / ghế mở đầu được nhỏ hơn). Đứng trên `Ground` (đường kẻ 4px), sau lưng `Circle` đỏ #C62828 / xanh #1E4FA8 viền nhòe (`filter:url(#rough)`).
- Bóng đổ = bản xám lệch trái 1,9% chiều cao, xuống 0,3%, opacity .35 (anh đã chốt).
- Nhân vật được phép đè lên chữ khi bố cục cần (zIndex 2), nhưng chữ chính vẫn đọc được.
- Rất ít chữ: serif viết thường (Playfair), từ khóa đậm nghiêng có màu. Số liệu: `Stat` mono in hoa + số to + gạch chân xanh #2E7D32. Trích dẫn: `Clip` thẻ giấy ngắn + dòng nguồn mono. `Stamp` đóng dấu đỏ. `Club` thẻ tên CLB mono trên nền màu áo có chấm halftone.
- `Arrow` mũi tên chấm cong vẽ dần, chỉ đúng vào người/chi tiết — công cụ kể chuyện chính.
- Chuyển cảnh: lia ngang/dọc có nhòe; trang "hub" (vd 3 vòng tròn nghi phạm) là trục, zoom xuyên vòng tròn → `FromCircle` mở cảnh sau; cuối video quay lại hub. Không khung nào đứng im >2s (máy quay drift, nhân vật thở nhẹ, Ken Burns nền).
- Chữ/hình bật theo nhịp câu: `R(i, frac)` = thời điểm trong câu i.
- Logo kênh góc trên phải 92px tròn; khung kết 3s: logo nảy + "đăng ký để không bỏ lỡ bên kia bảng tỷ số".

## 7. Âm thanh
- `sfx_lib.py` (numpy): whoosh, boom, pop, thud, tick, paper, marker, creak (ghế). `sfx_mix.py`: whoosh mỗi chuyển cảnh, boom ở zoom/sự thật sốc, pop mỗi câu, thud+creak khi ghế đổ, tick khi số chạy, marker khi mũi tên vẽ; nhạc nền lo-fi 80BPM duck theo giọng; giọng ×1,5 + SFX ×0,45; `loudnorm I=-14 TP=-1.5`.

## 8. Render & giao
- Bản xem trước (`--scale=0.5`, 960×540) phải ghi rõ "bản nháp 540p" khi gửi. Anh duyệt xong → render full 1080p `--crf=18` (~10 phút cho 85s) rồi gửi + lưu.
- Kiểm tra: `npx tsc`, still `--scale=0.15` nhiều mốc → contact sheet → xem (chữ đè, logo Gemini, nhân vật lệch).
- Xem trước: `--scale=0.5` chạy nohup + vòng chờ; nén `libx264 -preset veryfast -crf 26` → lưu vào `90-plus/<chu-de>/` với tên `_vN` rồi gửi người dùng xem.
- Duyệt xong mới render Full HD. Bản 9:16: khuôn `MU2.tsx` (1080×1920), cắt 2–3 đoạn hay nhất.

## 9. Phân tích chiến thuật (khuôn `template/MUT.tsx`, đã được anh duyệt)
Dùng cho đoạn giải thích tình huống/đội hình (30–60s mỗi tình huống), ghép vào video dài hoặc đứng riêng.

**Nghiên cứu riêng cho chiến thuật:** đọc bài phân tích trận (The Analyst/Opta, Squawka, Coaches' Voice, UEFA insights, báo uy tín) để lấy: sơ đồ hai đội, cách triển khai bóng, tình huống bàn thắng (phút, ai chạy vào đâu), số liệu hiệp/trận (kiểm soát bóng, cú sút, xG). Vị trí chấm là **sơ đồ minh hoạ** dựa trên mô tả — ghi "sơ đồ minh hoạ" + nguồn số liệu.

**Hình:**
- Sân 105×68 m vẽ nét mực trên nền giấy, `S=15` px/m, nghiêng 3D `rotateX(34deg)` trong div `perspective: 2200`, `transformStyle: preserve-3d`. **Không đặt `opacity` lên mặt phẳng sân** (làm mất 3D, cutout bị bẹp) — muốn làm mờ sân thì phủ lớp giấy rgba lên trên.
- Cầu thủ = chấm tròn 44px màu đội (xanh #1E4FA8 / đỏ #C62828) viền kem, bóng đổ; nhãn tên mono in hoa chỉ hiện khi lời đọc nhắc tới; chấm phụ mờ đi khi cần dồn chú ý.
- Nhân vật chính "bật" từ chấm thành cutout poster đứng trên sân: billboard `rotateX(-34deg)`, gốc ở chân, bóng lệch như quy tắc chung.
- Đường kẻ theo lời đọc, vẽ dần bằng mask: chuyền = nét liền + mũi tên; chạy chỗ = nét chấm; lựa chọn chuyền = nét gạch mảnh nhấp nháy. Vùng trống = vòng tròn đỏ gạch đứt tô nhạt; khoảng hở giữa 2 cầu thủ = đường gạch đỏ + nhãn "KHOẢNG TRỐNG".
- Camera: keyframe [t, tâm x(m), tâm y(m), scale] nội suy mượt; tổng quan (~0.8) → zoom khu vực (1.3–1.5) → bám bóng → tổng quan. Chừa khoảng trên đầu khi có cutout đứng (hạ tâm y).
- Overlay: câu hỏi serif + thẻ CLB ở đầu; nhãn sơ đồ mono "COMO · 4-2-3-1"; `Stamp` cho khoảnh khắc chốt ("1 ĐƯỜNG CHUYỀN", "1–0 · PHÚT 2") + chớp trắng khi ghi bàn; `Stat` số liệu khi zoom ra; kết bằng cutout lớn + vòng tròn và câu chốt luận điểm. Chữ đặt né cutout (đổi sang bên phải khi nhân vật đứng bên trái).
- SFX: pop khi chấm bật ra, whoosh khi chạy/zoom, thud mỗi đường chuyền, marker khi vẽ vùng, boom khi ghi bàn.

**Mẫu kịch bản tình huống (~9 câu):** câu hỏi tranh cãi → sơ đồ hai đội → cách đối thủ triển khai → hành động của nhân vật chính → điều sai (không ai hỗ trợ / khoảng trống) → đường chuyền xuyên tuyến → hậu quả (bàn thua) → số liệu xác nhận → kết luận một câu.

## 10. Bộ đồ hoạ dữ liệu (khuôn `template/MUV.tsx`)
Các component cùng phong cách giấy–mực, dùng lại trong mọi video:
- `FormChart`: điểm tích luỹ theo trận (đường đỏ vẽ dần, chấm xanh thắng / xám hoà / đỏ thua) + đường gạch xanh lá làm mốc so sánh (vd nhịp top 4).
- `Radar`: 6 chỉ số, 2 đa giác đỏ/xanh bung lần lượt.
- `ShotMap`: nửa sân, vòng tròn to = xG cao, tô đặc = bàn thắng, bảng tổng (cú sút, tổng xG, bàn).
- `PassNet`: nút = vị trí (to = chạm nhiều), cạnh dày = chuyền nhiều, trục chính tô đỏ + vòng gạch.
- `Heat`: các đốm đỏ blur cắt trong khung sân + mũi tên hướng tấn công.
Số liệu thật lấy từ FBref/Understat/bài phân tích, ghi nguồn; số mẫu thì ghi "SỐ LIỆU MINH HOẠ". Tiêu đề: kicker mono + câu serif có từ khoá đậm nghiêng; chừa chỗ để tiêu đề không đè lên sân.

## 11. Giải thích chấn thương / cơ thể (khuôn `template/MUI.tsx`, đã được anh duyệt)
Theo mẫu MEZZALA (De Jong cổ chân). Trình tự ~10 câu, ~35s:
1. Cầu thủ ngồi ôm chỗ đau trên đường nền + câu hỏi "tình hình *nghiêm trọng*?".
2. Tiêu đề tạp chí khoa học serif đậm nghiêng + gạch ngang (vd *British Journal of Sports Medicine*), dòng mô tả nghiên cứu nhỏ, `Stat` số liệu dịch tễ (tỉ lệ, số ca/mùa/đội).
3. Cận cảnh phần cơ thể (cutout cắt từ đùi xuống giày, rất to, đứng trên `Ground`) + vòng tròn nâu đỏ #8E2F1B góc trên với câu hỏi chữ kem "vì sao lại *chấn thương*?" + kính lúp SVG tự vẽ.
4. Cơ học động tác: cutout toàn thân + mũi tên chấm chỉ "hạ *trọng tâm*", "áp lực lên *chân trụ*", "*mắt cá* gánh trọng lượng".
5. "X-quang": vòng tròn đen bung ra đúng vị trí khớp, bên trong là hình xương (line art trắng nền đen) + đường dây chằng nháy đỏ; kính lúp + mũi tên chỉ vào; chữ cơ chế + `Stat`.
6. Một con số chốt (số mono khổng lồ đếm lên) + nguồn.
7. Câu kết cảm xúc + cutout trên vòng tròn đỏ.

Tài nguyên Flow (poster đỏ–đen, cầu thủ vô danh áo đỏ trơn khi nói chung chung): ngồi ôm chỗ đau; rê bóng hạ trọng tâm (side view); cận cảnh chân (shorts→giày, một chân đạp bóng, chân trụ dưới đất); hình xương giải phẫu `white line art on solid black, like an X-ray, lateral view, no labels`.

An toàn: chỉ dùng số liệu từ nghiên cứu/nguồn y khoa uy tín (BJSM, UEFA ECIS, PubMed), ghi tên nghiên cứu ở chân màn hình. Với cầu thủ thật: chỉ nêu chẩn đoán/thời gian nghỉ do CLB hoặc báo chí công bố, không tự suy đoán bệnh án.

## 12. Việc còn mở
- Thư viện nhân vật nhiều tư thế (đứng, chỉ tay, ôm đầu, ăn mừng) cho ~50 HLV/ngôi sao; khuôn thumbnail; chuyển đổi đội hình có bóng/không bóng.