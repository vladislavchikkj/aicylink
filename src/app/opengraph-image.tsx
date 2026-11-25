import { brand } from "@/content/brand";
import { ImageResponse } from "next/og";
import { MARK_PATH, SPARKLE_PATH } from "@/components/logo";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.title} ${site.titleAccent}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: brand.graphite,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="88" height="48" viewBox="330 420 630 340">
            <path d={MARK_PATH} fill="#ffffff" />
            <path d={SPARKLE_PATH} fill={brand.copper} />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700, color: "#ffffff" }}>{site.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 76, fontWeight: 800, color: "#ffffff", letterSpacing: -3, lineHeight: 1.05 }}>{site.title}</span>
          <span
            style={{
              fontSize: 76,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1.05,
              color: "#e3dfd3",
            }}
          >
            {site.titleAccent}
          </span>
          <span style={{ marginTop: 28, fontSize: 28, color: "#c2c3ba", maxWidth: 900 }}>{site.description}</span>
        </div>
      </div>
    ),
    size,
  );
}
