import { ImageResponse } from "next/og";

export const alt =
  "Lakshya Sharma, AI Full Stack Engineer. 77.5% eval accuracy, 100% valid SQL, 57 API endpoints.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const PROOF = [
  { value: "77.5%", label: "eval accuracy" },
  { value: "100%", label: "valid SQL" },
  { value: "57", label: "API endpoints" },
];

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
          background: "#0A0A0A",
          color: "#F5F5F7",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#A1A1A6",
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "#39FF14",
              display: "flex",
            }}
          />
          AI Full Stack Engineer
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            Lakshya Sharma
          </div>
          <div style={{ fontSize: 32, color: "#A1A1A6" }}>Delhi, India</div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 64,
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 32,
          }}
        >
          {PROOF.map((item) => (
            <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 56, fontWeight: 800, color: "#39FF14", lineHeight: 1.1 }}>
                {item.value}
              </div>
              <div style={{ fontSize: 24, color: "#A1A1A6" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
