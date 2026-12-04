import { ImageResponse } from "next/og";

// Aperçu de lien neutre (WhatsApp, SMS…) : ne dévoile rien de la demande.
export const alt = "WillYou – Une surprise t'attend";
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
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 40%, #5a0a18 0%, #0e0b0c 70%)",
          color: "#fbf5ee",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 12, color: "#c9a45c", textTransform: "uppercase" }}>
          WillYou
        </div>
        <div style={{ marginTop: 28, fontSize: 84, fontStyle: "italic" }}>Une surprise t&apos;attend</div>
        <div style={{ marginTop: 36, width: 220, height: 2, background: "#c9a45c" }} />
      </div>
    ),
    size,
  );
}
