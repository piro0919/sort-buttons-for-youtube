import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { routing } from "@/i18n/routing";

export const alt = "Sort Buttons for YouTube";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Rendered at build time: public/ is not bundled with a dynamic function. */
export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

/* Shown at 176px in the kk-web list and around 500px on X cards. At that
   size only the icon, the name and one line survive, so the name is the largest */
/* Every character here has to be in the font in assets/. */
const COPY = {
  en: ["Sort a channel", "in one click"],
  ja: ["動画の並べ替えを", "ワンクリックで"],
};

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<ImageResponse> {
  const { locale } = await params;
  const lines = locale === "ja" ? COPY.ja : COPY.en;
  const [icon, font] = await Promise.all([
    readFile(join(process.cwd(), "public/icon-512.png")),
    readFile(join(process.cwd(), "assets/NotoSansJP-ExtraBold-subset.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        // The ground of the icon, so that its square does not show.
        background: "#262060",
        color: "#fff",
        display: "flex",
        height: "100%",
        justifyContent: "space-between",
        padding: "0 50px 0 80px",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        {/* The name is too long for one line at this size, so it breaks before "for" */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            lineHeight: 1.1,
          }}
        >
          <div>Sort Buttons</div>
          <div>for YouTube</div>
        </div>
        <div
          style={{
            color: "#fcaecb",
            display: "flex",
            flexDirection: "column",
            fontSize: 42,
            lineHeight: 1.4,
            marginTop: 28,
          }}
        >
          {lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
      </div>
      {/* biome-ignore lint/performance/noImgElement: next/image is not available in ImageResponse */}
      <img
        alt=""
        height={430}
        src={`data:image/png;base64,${icon.toString("base64")}`}
        width={430}
      />
    </div>,
    { ...size, fonts: [{ data: font, name: "Noto Sans JP", style: "normal", weight: 800 }] },
  );
}
