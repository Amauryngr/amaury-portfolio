import { ImageResponse } from "next/og";

/* Static export: no request to read, resolves fully at build time. */
export const dynamic = "force-static";

export const alt = "Amaury Nogueira, Data Analytics & Digital Marketing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Branded OG card generated at build time (shareable link preview). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07080c",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "#3d7bff",
              color: "#fff",
              fontSize: 34,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            AN
          </div>
          <div style={{ color: "#9aa2b1", fontSize: 28 }}>Portfolio 2026</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              color: "#eceef3",
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            Amaury Nogueira
          </div>
          <div style={{ color: "#7aa0ff", fontSize: 34, fontWeight: 500 }}>
            Marketing · Business Strategy · AI Projects
          </div>
        </div>

        <div style={{ color: "#656e80", fontSize: 26 }}>
          EDHEC BBA · ORSYS · VitalityX · South Korea
        </div>
      </div>
    ),
    { ...size },
  );
}
