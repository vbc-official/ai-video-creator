---
name: ai-video-creator
description: >-
  Creates high-retention short-form video ad scripts, 3-second hooks, PAS/AIDA pacing
  structures, shot-by-shot storyboards, and 9:16 safe-zone layouts for TikTok and Reels.
  Activate when the user asks to create a TikTok video script, Reels ad, short-form
  storyboard, or video hook ("tạo kịch bản video TikTok", "làm video quảng cáo Reels",
  "viết script bán hàng ngắn").
metadata:
  code: AI-03
  title: "AI Video Creator"
  group: "Tiềm năng"
  priority: 3
  target_users: "Nhà sáng tạo nội dung"
  menu_categories:
    - "Trending"
    - "Popular"
    - "Video & Audio"
    - "Marketing"
  version: "1.0.0"
---

# AI Video Creator

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Biến ý tưởng sản phẩm hoặc thông điệp bán hàng thành **kịch bản video ngắn tối ưu chuyển đổi cho TikTok & Reels**, hoàn chỉnh từ Hook 3 giây đầu, nhịp dựng theo công thức PAS/AIDA/Problem-Solution-Proof, bảng storyboard từng cảnh, vùng an toàn `9:16` đến các biến thể CTA.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Muốn **viết kịch bản video quảng cáo ngắn (15s-60s)** cho TikTok, Instagram Reels, Facebook Reels hoặc YouTube Shorts.
- Cần **công thức Hook 3 giây đầu** để giữ chân người xem không lướt qua.
- Cần **bảng storyboard chi tiết từng cảnh (Shot-by-Shot)** để tự quay bằng điện thoại hoặc đưa vào công cụ tạo video AI (Sora, Kling, Runway, Veo).
- Muốn tối ưu **nhịp dựng (pacing), chữ trên màn hình (on-screen text)** và **vùng an toàn `9:16`** để không bị che bởi nút Tim, Bình luận hay Mô tả sản phẩm.

Không kích hoạt nếu người dùng chỉ cần chụp ảnh tĩnh hoặc thiết kế trang web.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa nêu rõ thông tin, chỉ hỏi tối đa **2-3 câu ngắn** hoặc dùng **Smart Defaults** bên dưới và ghi chú rõ:

| Tham số | Câu hỏi khai thác | Smart Default (Nếu bỏ trống) |
| :--- | :--- | :--- |
| **Sản phẩm & USP** | Sản phẩm là gì, giải quyết nỗi đau nào của khách? | Khai thác 1 vấn đề nổi bật nhất từ mô tả sản phẩm |
| **Thời lượng & Nền tảng** | Video dài 15s, 30s hay 45s? TikTok hay Reels? | `30 giây` - TikTok Shop & Reels (`9:16` 1080x1920px) |
| **Công thức kịch bản** | Chọn PAS, AIDA hay Problem-Solution-Proof? | Problem-Solution-Proof (dễ quay, chuyển đổi tốt nhất cho sản phẩm) |
| **Hình thức sản xuất** | Người thật nói trước cam, B-roll lồng tiếng hay AI Video? | B-roll quay cận cảnh + Voiceover tiếng Việt tự nhiên |
| **Mục tiêu CTA** | Bấm Giỏ hàng vàng, Nhắn tin hay Bình luận nhận quà? | Bấm Giỏ hàng góc trái / Link bio |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Thiết kế 3 Biến thể Hook 3 Giây Đầu (00:00-00:03)**
   - Kết hợp **Visual Hook** (chuyển động mạnh, cận cảnh vấn đề, so sánh Before/After) + **Text Hook** (chữ to giữa trên màn hình) + **Audio Hook** (câu hỏi chạm nỗi đau hoặc con số gây tò mò).
   - Luôn cung cấp 3 phương án Hook để nhà sáng tạo test A/B.
2. **Chọn Cấu trúc Nhịp Dựng (Short-Form Pacing)**
   - **PAS (Problem - Agitate - Solution):** Nêu nỗi đau (0-5s) → Khoét sâu hậu quả (5-12s) → Đưa sản phẩm giải quyết & CTA (12-30s).
   - **AIDA (Attention - Interest - Desire - Action):** Gây chú ý (0-3s) → Thông tin bất ngờ (3-10s) → Chứng minh kết quả/feedback (10-22s) → Kêu gọi hành động (22-30s).
   - **Problem - Solution - Proof:** Đánh thẳng vấn đề (0-5s) → Demo sản phẩm hoạt động (5-18s) → Bằng chứng thực tế + CTA (18-30s).
   - Quy tắc vàng: **Đổi góc máy hoặc hiệu ứng thị giác mỗi 2-3 giây** để giữ nhịp xem.
3. **Lập Bảng Storyboard Chi Tiết (Shot-by-Shot)**
   - Trình bày đầy đủ 5 cột: `Timecode | Visual / B-roll | Voiceover (Lời thoại) | On-screen Text | SFX / Nhạc nền`.
   - Kiểm soát tốc độ đọc Voiceover tự nhiên của tiếng Việt: khoảng **2.5-3 từ/giây** (tối đa ~75-90 từ cho video 30s).
4. **Cài đặt Vùng An Toàn `9:16` & Retention Loops**
   - **Safe Zone `9:16`:** Chừa **15% trên cùng** (tránh thanh tìm kiếm/tab), **20% bên phải** (tránh nút Tim, Comment, Share) và **30% dưới cùng** (tránh caption & nút Giỏ hàng TikTok Shop). Đặt On-screen Text ở vùng **1/3 trên-giữa**.
   - **Retention Loop:** Gợi ý câu giữ chân ở giữa video (*"Nhưng điểm ăn tiền nhất nằm ở giây thứ 20..."*) hoặc vòng lặp cuối video nối mượt về đầu video.
5. **Tạo Biến thể CTA & Prompt AI Video (Nếu cần)**
   - Cung cấp 2-3 mẫu CTA (Urgency, Curiosity, Social Proof) và gợi ý prompt B-roll nếu người dùng dựng bằng công cụ AI.

### Bản đồ Vùng An Toàn `9:16` (1080x1920px) & Nhịp Dựng

| Vùng khung hình | Tỷ lệ chiếm chỗ | Quy tắc hiển thị |
| :--- | :--- | :--- |
| **Mép trên (0-15%)** | Thanh tìm kiếm, tab Đang follow / Dành cho bạn | Không đặt phụ đề hoặc tiêu đề quan trọng |
| **Cạnh phải (20% bên phải)** | Avatar, Tim, Bình luận, Lưu, Chia sẻ | Giữ trống bên phải, tránh lệch text sát mép |
| **Vùng an toàn chính (15-65%)** | Trung tâm khung hình | Đặt chủ thể chính và **On-screen Text** to, rõ |
| **Đáy màn hình (30% dưới)** | Tên kênh, Caption, Âm thanh, Nút Giỏ hàng vàng | Không đặt CTA text ở đáy; chỉ dùng mũi tên chỉ xuống |
| **Nhịp cắt cảnh (Pacing)** | 2-3 giây / shot | Mỗi cảnh thay đổi góc quay, zoom nhẹ hoặc B-roll mới |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi kịch bản video xuất ra phải gồm đủ 5 phần:

1. **Tổng quan Chiến lược:** Thời lượng, công thức (PAS/AIDA/Problem-Solution-Proof), tệp người xem và thông điệp chính.
2. **3 Phương án Hook 3 Giây Đầu:** Mỗi phương án ghi rõ *Visual Hook + Audio Hook + Text Hook*.
3. **Bảng Storyboard Từng Cảnh (Shot-by-Shot):** Đủ 5 cột `Timecode | Visual / B-roll | Voiceover | On-screen Text | SFX/Music`.
4. **Hướng dẫn Safe Zone `9:16` & Kỹ thuật Giữ chân (Retention):** Vị trí đặt chữ, nhịp cắt cảnh 2-3s và mẹo loop video.
5. **3 Biến thể CTA + Prompt Tạo Cảnh AI (tùy chọn):** Giúp test chuyển đổi linh hoạt.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi gửi kịch bản cho người dùng, tự kiểm tra:

- [ ] **Hook dưới 3 giây:** Có ít nhất 3 biến thể Hook rõ cả hình ảnh, lời nói và chữ trên màn hình.
- [ ] **Nhịp dựng & tốc độ thoại hợp lý:** Đổi cảnh mỗi 2-3 giây; tổng số từ Voiceover khớp với thời lượng video (~2.5-3 từ/giây).
- [ ] **Đủ 5 cột Storyboard:** Bảng có đủ `Timecode | Visual / B-roll | Voiceover | On-screen Text | SFX/Music`.
- [ ] **Tuân thủ Safe Zone `9:16`:** Đã nhắc vị trí đặt text tránh vùng UI nút bấm và giỏ hàng TikTok/Reels.
- [ ] **Đúng chuẩn mẫu:** Đã tham chiếu cấu trúc và ví dụ thực tế trong [references/templates.md](./references/templates.md).

### Công thức Phối Hợp Nhạc Nền & Hiệu Ứng Âm Thanh (SFX)
- **00:00-00:03:** Dùng SFX mạnh (*Whoosh*, *Pop*, *Crunch*) ngay giây đầu tiên để đánh thức thính giác trước khi nhạc nền vào nhịp.
- **Giọng đọc (Voiceover):** Nên để âm lượng giọng đọc ở mức `0dB đến -3dB`, nhạc nền hạ xuống `-18dB đến -22dB` để lời thoại tiếng Việt luôn rõ ràng trên loa điện thoại.
- **Phụ đề (Captions):** Bật phụ đề tự động cỡ chữ vừa phải, highlight từ khóa USP bằng màu tương phản (vàng/trắng viền đen).
