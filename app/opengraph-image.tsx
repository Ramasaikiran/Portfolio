import { ImageResponse } from "next/og";
import { PERSONAL_INFO } from "@/lib/constants";

export const alt = `${PERSONAL_INFO.name} portfolio`;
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
                    justifyContent: "space-between",
                    padding: 72,
                    background: "#e6ece8",
                    color: "#10271f",
                }}
            >
                <div style={{ display: "flex", fontSize: 148, fontWeight: 800, lineHeight: 0.92, letterSpacing: -6 }}>
                    {PERSONAL_INFO.name.split(" ").slice(0, 2).join(" ")}
                    <br />
                    {PERSONAL_INFO.name.split(" ").slice(2).join(" ")}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", fontSize: 40, fontWeight: 600 }}>{PERSONAL_INFO.tagline}</div>
                    <div style={{ display: "flex", fontSize: 28, color: "#3f6554" }}>{PERSONAL_INFO.title}</div>
                </div>
            </div>
        ),
        size
    );
}
