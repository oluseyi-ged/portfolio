import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The dark room, in one card: raven ground, one poppy-red tab, the line. */
export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f0f12",
          color: "#f2f0ea",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#b4b2ab" }}>
          {profile.name}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                background: "#e0322f",
                color: "#ffffff",
                fontSize: 30,
                padding: "14px 34px",
              }}
            >
              Work
            </div>
            <div
              style={{
                display: "flex",
                background: "#b9d3ee",
                color: "#0f0f12",
                fontSize: 30,
                padding: "14px 34px",
                marginLeft: 8,
              }}
            >
              Playground
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 86, lineHeight: 1.05, maxWidth: 940 }}>
            {profile.line}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: "#b4b2ab" }}>
          {profile.role} · {profile.location}
        </div>
      </div>
    ),
    size,
  );
}
