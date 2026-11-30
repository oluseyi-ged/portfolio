import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The same folder as icon.svg, as a PNG for iOS home screens. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0f0f12",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path
            d="M3 7.5Q3 5 5.5 5H12.5Q15 5 15 7.5V10.5H26.5Q29 10.5 29 13V24.5Q29 27 26.5 27H5.5Q3 27 3 24.5Z"
            fill="#b9d3ee"
          />
        </svg>
      </div>
    ),
    size,
  );
}
