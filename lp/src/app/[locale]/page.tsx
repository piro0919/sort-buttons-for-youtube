import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import updates from "../../../public/updates.json";
import { Comparison } from "./comparison";

const REPO = "https://github.com/piro0919/sort-buttons-for-youtube";
const NOTES = ["install", "channels", "data"] as const;

/** The newest signed file. The release script appends to updates.json. */
function downloadUrl(): string {
  const entries: { update_link: string }[] =
    updates.addons["sort-buttons-for-youtube@piro0919"].updates;

  return entries.at(-1)?.update_link ?? `${REPO}/releases/latest`;
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<ReactNode> {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations();
  const other = locale === "ja" ? "en" : "ja";

  return (
    <div className="mx-auto max-w-2xl px-5 pb-10 sm:px-8">
      <header className="flex h-16 items-center justify-end text-sm text-soft">
        <Link className="hover:underline" href="/" hrefLang={other} lang={other} locale={other}>
          {t("Common.language")}
        </Link>
      </header>

      <main className="pt-4 sm:pt-10">
        <h1 className="flex items-center gap-3 font-bold text-[22px] leading-tight sm:gap-4 sm:text-3xl">
          <Image
            alt=""
            className="size-11 rounded-xl sm:size-14"
            height={56}
            priority
            src="/icon-192.png"
            width={56}
          />
          Sort Buttons for YouTube
        </h1>
        <p className="mt-6 mb-8 whitespace-pre-line leading-relaxed">{t("Page.description")}</p>

        <Comparison />

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            className="rounded-lg bg-ink px-5 py-2.5 font-bold text-white transition-colors hover:bg-[#3a3190]"
            href={downloadUrl()}
          >
            {t("Common.download")}
          </a>
          <span className="text-sm text-soft">{t("Page.requirement")}</span>
        </div>

        <ul className="mt-8 list-disc space-y-2 pl-5 text-[15px] text-soft leading-relaxed">
          {NOTES.map((note) => (
            <li key={note}>{t(`Page.${note}`)}</li>
          ))}
        </ul>
      </main>

      <footer className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-line border-t pt-6 text-sm text-soft">
        <span className="mr-auto">© 2027 piro0919</span>
        <a className="hover:underline" href="https://buymeacoffee.com/piro0919">
          Buy Me a Coffee
        </a>
        <a className="hover:underline" href={REPO}>
          GitHub
        </a>
      </footer>
    </div>
  );
}
