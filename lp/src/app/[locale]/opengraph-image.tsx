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

/* Every character here has to be in the font in assets/. */
const COPY = {
  en: { lines: ["Sort a channel", "in one click"], chips: ["Latest", "Popular", "Oldest"] },
  ja: {
    lines: ["動画の並べ替えを", "ワンクリックで"],
    chips: ["新しい順", "人気の動画", "古い順"],
  },
};

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<ImageResponse> {
  const { locale } = await params;
  const { chips, lines } = locale === "ja" ? COPY.ja : COPY.en;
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
        <div style={{ color: "#fcaecb", fontSize: 32, marginBottom: 22 }}>
          Sort Buttons for YouTube
        </div>
        {lines.map((line) => (
          <div key={line} style={{ fontSize: 78, lineHeight: 1.2 }}>
            {line}
          </div>
        ))}
        <div style={{ display: "flex", gap: 16, marginTop: 44 }}>
          {chips.map((chip, index) => (
            <div
              key={chip}
              style={{
                background: index === 0 ? "#fcaecb" : "#45398f",
                borderRadius: 16,
                color: index === 0 ? "#262060" : "#fff",
                fontSize: 34,
                padding: "12px 26px",
              }}
            >
              {chip}
            </div>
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
