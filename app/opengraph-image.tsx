import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Subhanshu — Motion, CGI and visual experiences";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#141218", color: "#f6f4ee", padding: 76 }}>
      <div style={{ display: "flex", fontSize: 24, color: "#c9bce9" }}>INDEPENDENT CREATIVE PRACTICE</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 146, fontWeight: 700, letterSpacing: -10 }}>Subhanshu<span style={{ color: "#c9bce9" }}>.</span></div>
        <div style={{ display: "flex", fontSize: 36 }}>Motion / CGI / Visual experiences</div>
      </div>
    </div>,
    size,
  );
}
