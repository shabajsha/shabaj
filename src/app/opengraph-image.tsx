import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

// The preview image shown when the site is shared on LinkedIn, Slack, email and so on.
export const alt = `${profile.name}: ${profile.role} at ${profile.institution}`;
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f6f4ee",
          color: "#1a1a17",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#6b695f" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#2c6a52" }} />
          {`${profile.role} · ${profile.institution}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, letterSpacing: "-0.04em", lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 36, fontSize: 34, lineHeight: 1.35, color: "#3b3a35", maxWidth: 940 }}>
            Backend systems, machine learning, and perception for VLA robots.
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#6b695f" }}>
          {profile.interests.map((interest) => (
            <span key={interest}>{interest}</span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
