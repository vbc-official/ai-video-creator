import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
