import { ImageResponse } from "next/og";

export const alt = "NOT ALONE: someone to talk to at 2 a.m.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dots = ["#E3E6FF", "#FFE2D6", "#D6F1E3", "#D5EFFA", "#FADBEA", "#F7E8C6"];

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
          background: "#000000",
          color: "#FFFFFF",
          padding: 80,
        }}
      >
        <div style={{ display: "flex" }}>
          {dots.map((c, i) => (
            <div key={c} style={{ width: 64, height: 64, borderRadius: 32, background: c, marginLeft: i === 0 ? 0 : -14, border: "5px solid #000000" }} />
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>Someone to talk to</div>
          <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>at 2 a.m.</div>
        </div>
        <div style={{ fontSize: 34, opacity: 0.8 }}>NOT ALONE. Six AI companions to talk to and play with.</div>
      </div>
    ),
    size,
  );
}
