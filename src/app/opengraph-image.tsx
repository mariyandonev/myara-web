import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Myara — Money, finally on your side.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#070F1F",
          backgroundImage:
            "radial-gradient(60% 50% at 50% 30%, rgba(245, 166, 35, 0.18) 0%, rgba(245, 166, 35, 0) 70%)",
          color: "#F8FAFC",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "#070F1F",
              border: "2px solid #F5A623",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F5A623",
              fontWeight: 800,
              fontSize: 28,
            }}
          >
            M
          </div>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>Myara</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            Money, finally on your side.
          </div>
          <div style={{ fontSize: 30, color: "#94A3B8", maxWidth: 900 }}>
            Track every expense, hit your goals, and see next month coming.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 22, color: "#94A3B8" }}>
          <span style={{ color: "#F5A623", fontWeight: 700 }}>4.8 / 5</span>
          <span>App Store &amp; Google Play</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
