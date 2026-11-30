import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background: "radial-gradient(circle at 85% 10%, #5a0b0b 0%, #070707 55%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#ff2d2d" }}>
          <div style={{ display: "flex", border: "3px solid #ff2d2d", borderRadius: 14, padding: "6px 14px" }}>SG</div>
          <span style={{ color: "#9a9a9a" }}>{"</>"} portfólio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 44, color: "#ff2d2d" }}>{profile.role}</div>
          <div style={{ fontSize: 28, color: "#9a9a9a", marginTop: 24 }}>{`Monity · Ninc ERP · ARX Jiu-Jitsu — ${profile.location}`}</div>
        </div>
      </div>
    ),
    size,
  );
}
