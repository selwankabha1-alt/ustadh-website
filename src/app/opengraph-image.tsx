import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} | ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// صورة بلا نص: مولّد الصور لا يشبك الحروف العربية بشكل صحيح.
export default function OgImage() {
  const colors = ["#FFB020", "#FF4FA0", "#9B6BFF", "#5C6BFF", "#00D1B5"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#150F45" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630">
          <path d="M1200 420 724 345" stroke="#fff" strokeWidth="12" />
          {colors.map((c, i) => (
            <path key={c} d={`M${556 - i * 9} ${300 + i * 24} L0 ${40 + i * 120} L0 ${130 + i * 120} L${551 - i * 9} ${320 + i * 24}Z`} fill={c} />
          ))}
          <path d="M640 90 430 500H850Z" fill="#2b2470" stroke="#fff" strokeWidth="5" />
        </svg>
      </div>
    ),
    size,
  );
}
