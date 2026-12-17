# AI Video Creator

> **EN:** Create promotional video scripts for TikTok and Reels | **VI:** Tạo video quảng cáo cho TikTok và Reels
> **Target Users / Đối tượng:** Content Creators / Nhà sáng tạo nội dung | **Group:** Priority #3 (AI Video Creator) | **Categories:** `Trending, Popular, Video & Audio, Marketing`

Create promotional video scripts for TikTok and Reels. Tạo video quảng cáo cho TikTok và Reels.

---

## When to Use / Khi nào sử dụng

- Muốn **viết kịch bản video quảng cáo ngắn (15s-60s)** cho TikTok, Instagram Reels, Facebook Reels hoặc YouTube Shorts.
- Cần **công thức Hook 3 giây đầu** để giữ chân người xem không lướt qua.
- Cần **bảng storyboard chi tiết từng cảnh (Shot-by-Shot)** để tự quay bằng điện thoại hoặc đưa vào công cụ tạo video AI (Sora, Kling, Runway, Veo).
- Muốn tối ưu **nhịp dựng (pacing), chữ trên màn hình (on-screen text)** và **vùng an toàn `9:16`** để không bị che bởi nút Tim, Bình luận hay Mô tả sản phẩm.

## Workflow / Quy trình thực hiện

1. Bản đồ Vùng An Toàn `9:16` (1080x1920px) & Nhịp Dựng

## Inside This Skill / Tài liệu bên trong

- [skills/ai-video-creator/SKILL.md](./skills/ai-video-creator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-video-creator/references/templates.md](./skills/ai-video-creator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-video-creator.git
```

### Antigravity (Plugin)
Copy `ai-video-creator/` into your plugins directory / Chép thư mục `ai-video-creator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-video-creator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-video-creator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-video-creator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-video-creator/SKILL.md` and bilingual templates in `skills/ai-video-creator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Muốn viết kịch bản video quảng cáo ngắn (15s-60s) cho TikTok, Instagram Reels, Facebook Reels hoặc YouTube Shorts"*
- *"Cần công thức Hook 3 giây đầu để giữ chân người xem không lướt qua"*
- *"Cần bảng storyboard chi tiết từng cảnh (Shot-by-Shot) để tự quay bằng điện thoại hoặc đưa vào công cụ tạo video AI (Sora, Kling, Runway, Veo)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
