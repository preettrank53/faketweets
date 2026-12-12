import { ImageResponse } from "next/og";

export const alt = "Free Tweet Mockup Generator — No Sign-Up, Instant PNG";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F8FAFC",
          padding: "56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "920px",
            backgroundColor: "#FFFFFF",
            border: "2px solid #E2E8F0",
            borderRadius: "28px",
            padding: "48px 52px",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              marginBottom: "28px",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "9999px",
                backgroundColor: "#0F172A",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
              }}
            >
              T
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#0F1419",
                }}
              >
                <span>Tweet Mockup Generator</span>
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "9999px",
                    backgroundColor: "#1D9BF0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <span style={{ fontSize: "22px", color: "#536471" }}>
                @nosignup_instant_png
              </span>
            </div>
          </div>

          <div
            style={{
              fontSize: "34px",
              lineHeight: 1.4,
              color: "#0F1419",
              fontWeight: 500,
            }}
          >
            Create clean, realistic tweet mockups in your browser. Zero sign-up,
            local profile persistence, custom formats (1:1, 9:16 TikTok, 4:5,
            16:9), and instant 2x PNG export.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
