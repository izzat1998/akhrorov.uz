import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Amirbek Akhrorov — Economist & Data Analyst";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #002244 0%, #0071BC 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Inter, sans-serif",
          color: "white",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#F4B400",
              fontWeight: 600,
            }}
          >
            Portfolio
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            Amirbek Akhrorov
          </div>
          <div
            style={{
              fontSize: "28px",
              opacity: 0.9,
              textAlign: "center",
            }}
          >
            Economist & Data Analyst
          </div>
          <div
            style={{
              width: "80px",
              height: "3px",
              background: "#F4B400",
              marginTop: "10px",
              marginBottom: "10px",
            }}
          />
          <div
            style={{
              fontSize: "20px",
              opacity: 0.75,
              textAlign: "center",
              maxWidth: "700px",
            }}
          >
            Turning data into development impact across Central Asia
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "40px",
            marginTop: "50px",
            fontSize: "16px",
            opacity: 0.6,
          }}
        >
          <span>5+ Research Papers</span>
          <span>•</span>
          <span>3+ Sectors</span>
          <span>•</span>
          <span>GPA 4.93/5</span>
          <span>•</span>
          <span>IELTS 7</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
