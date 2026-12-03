import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteName } from "./site-config";

export const alt = `${siteName} — websites, Google Business Profile and automation services, based in Bhiwadi`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const mark = await readFile(join(process.cwd(), "public", "golddigi-mark.png"));
  const markSource = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#f7f6f2", color: "#203f35", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 48, fontWeight: 700 }}>
        {/* ImageResponse renders a native image from the embedded PNG. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markSource} alt="" width={52} height={52} style={{ marginRight: 12 }} />
        {siteName}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 64, lineHeight: 1.15, letterSpacing: -2 }}>
        <div>Business websites.</div>
        <div>Google Business Profile.</div>
        <div style={{ color: "#b63619" }}>Practical automations.</div>
      </div>
      <div style={{ display: "flex", fontSize: 26 }}>Based in Bhiwadi · Available remotely</div>
    </div>,
    size,
  );
}
