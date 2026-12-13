import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 3, background: "#16161b", color: "#f4f3ee", fontSize: 31, fontWeight: 700 }}>
      S<span style={{ color: "#c9bce9" }}>.</span>
    </div>,
    size,
  );
}
