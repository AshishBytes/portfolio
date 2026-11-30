import { ImageResponse } from "next/og";
import { site } from "@repo/config";

export const alt = `${site.name} — Instagram portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          color: "#e8e7e6",
          background: "#0b0b0b",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-2px" }}>ash</div>
          <div style={{ color: "#765cff", fontSize: 14, letterSpacing: 4 }}>BYTES</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, lineHeight: 1, fontWeight: 600, letterSpacing: "-5px" }}>{site.name}</div>
          <div style={{ color: "#92918f", fontSize: 28 }}>Instagram portfolio · reels and social links.</div>
        </div>
        <div style={{ color: "#8e7aff", fontSize: 20 }}>Instagram · YouTube · GitHub · X · LinkedIn</div>
      </div>
    ),
    { ...size },
  );
}
