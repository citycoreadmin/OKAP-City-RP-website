import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const dynamic = "force-static";
export const alt = "DREAM CITY RP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), "app/icon.png")).toString("base64")}`;
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "linear-gradient(135deg,#060917 0%,#1a0b3d 60%,#3a0f4f 100%)", color: "white", alignItems: "center", padding: 80, borderBottom: "14px solid #22e6ff" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} width={400} height={400} alt="" />
      <div style={{ display: "flex", flexDirection: "column", marginLeft: 50 }}>
        <div style={{ color: "#22e6ff", fontSize: 24, letterSpacing: 8 }}>YOUR CITY. YOUR STORY.</div>
        <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: -4, lineHeight: 1 }}>DREAM CITY RP</div>
        <div style={{ fontSize: 28, color: "#ff4fa3" }}>A WORLD OF POSSIBILITIES.</div>
      </div>
    </div>, size,
  );
}
