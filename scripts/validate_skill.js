#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-video-creator",
  "title": "AI Video Creator - Create promotional video scripts for TikTok and Reels | Tạo video quảng cáo cho TikTok và Reels",
  "description": "Create promotional video scripts for TikTok and Reels. Tạo video quảng cáo cho TikTok và Reels. Target: Content Creators / Nhà sáng tạo nội dung.",
  "prompts": [
    "Muốn viết kịch bản video quảng cáo ngắn (15s-60s) cho TikTok, Instagram Reels, Facebook Reels hoặc YouTube Shorts",
    "Cần công thức Hook 3 giây đầu để giữ chân người xem không lướt qua",
    "Cần bảng storyboard chi tiết từng cảnh (Shot-by-Shot) để tự quay bằng điện thoại hoặc đưa vào công cụ tạo video AI (Sora, Kling, Runway, Veo)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
