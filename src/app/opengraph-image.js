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
          color: "#FFFFFF",
          padding: "72px",
          border: "1px solid #262626",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#A3A3A3",
            borderBottom: "1px solid #262626",
            paddingBottom: 24,
          }}
        >
          <span>Portfolio</span>
          <span>Delhi, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            Lakshya Sharma
          </div>
          <div style={{ fontSize: 34, color: "#A3A3A3" }}>
            AI Full Stack Engineer
          </div>
        </div>

        <div style={{ display: "flex", gap: 64 }}>
          {PROOF.map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", flexDirection: "column", gap: 4 }}
            >
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1.1,
                }}
              >
                {item.value}
              </div>
              <div style={{ fontSize: 22, color: "#A3A3A3" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
