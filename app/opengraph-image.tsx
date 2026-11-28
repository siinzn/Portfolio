import { ImageResponse } from "next/og";

// Preview card shown when the site is shared (LinkedIn, Discord, X, ...).
export const alt = "Muhammad Sinan — Systems & Graphics Programmer";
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
          justifyContent: "center",
          padding: "0 96px",
          backgroundColor: "#0c0d0d",
          backgroundImage:
            "linear-gradient(rgba(145,170,145,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(145,170,145,0.06) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
          color: "#f5f5f4",
        }}
      >
        <div style={{ display: "flex", fontSize: 84, fontWeight: 600, letterSpacing: "-0.04em" }}>
          Hi, I&apos;m&nbsp;<span style={{ color: "#91aa91" }}>Muhammad Sinan</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 36, color: "#a8a29e" }}>
          Backend & Systems Programming | Graphics Enthusiast
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 64,
            paddingTop: 28,
            borderTop: "1px solid #292524",
            fontSize: 26,
            letterSpacing: "0.18em",
            color: "#d6d3d1",
          }}
        >
          C++&nbsp;&nbsp;<span style={{ color: "#718b73" }}>•</span>&nbsp;&nbsp;PYTHON&nbsp;&nbsp;
          <span style={{ color: "#718b73" }}>•</span>&nbsp;&nbsp;JAVASCRIPT
        </div>
      </div>
    ),
    size,
  );
}
