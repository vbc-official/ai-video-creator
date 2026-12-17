#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-video-creator"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Muốn viết kịch bản video quảng cáo ngắn (15s-60s) cho TikTok, Instagram Reels, Facebook Reels hoặc YouTube Shorts"
  printf '%s\n' "2. Cần công thức Hook 3 giây đầu để giữ chân người xem không lướt qua"
  printf '%s\n' "3. Cần bảng storyboard chi tiết từng cảnh (Shot-by-Shot) để tự quay bằng điện thoại hoặc đưa vào công cụ tạo video AI (Sora, Kling, Runway, Veo)"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
