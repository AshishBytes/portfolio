import { ImageResponse } from "next/og";
import { site } from "@repo/config";

export const alt = `${site.name} — creator profile`;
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
          color: "#f3f2f6",
          background: "#070708",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ color: "#7b6cff", fontSize: 38, fontWeight: 700, letterSpacing: "-6px" }}>ash.</div>
          <div style={{ width: 1, height: 28, background: "#7b6cff" }} />
          <div style={{ color: "#9a99a3", fontSize: 19, letterSpacing: 2 }}>CREATOR PROFILE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 76, lineHeight: 1, fontWeight: 600, letterSpacing: "-4px" }}>{site.name}</div>
          <div style={{ color: "#9a99a3", fontSize: 28 }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#cfc8ff", fontSize: 22 }}>
          <div style={{ width: 8, height: 8, borderRadius: 50, background: "#7b6cff" }} />
          <div>Instagram · YouTube · GitHub · X · LinkedIn</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
