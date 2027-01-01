import { Coffee, Plus } from "lucide-react";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import updates from "../../../public/updates.json";
import { Comparison } from "./comparison";
import { Demo } from "./demo";

const REPO = "https://github.com/piro0919/sort-buttons-for-youtube";
const STEPS = ["download", "open", "use"] as const;
const QUESTIONS = ["channels", "look", "data", "change", "browsers"] as const;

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
  const wrap = "mx-auto max-w-[1180px] px-5 sm:px-8";
  const button =
    "items-center justify-center whitespace-nowrap rounded-full font-bold transition-colors";
  const primary = `${button} bg-ink text-white hover:bg-[#3a3190]`;
  const heading =
    "text-balance text-center font-extrabold text-[28px] leading-tight tracking-tight sm:text-4xl";

  return (
    <>
      <header className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <span className="flex items-center gap-2.5 font-extrabold text-[15px] leading-tight sm:text-lg">
          <Image alt="" className="rounded-lg" height={32} src="/icon-192.png" width={32} />
          Sort Buttons for YouTube
        </span>
        <span className="flex items-center gap-6 text-sm">
          <Link href="/" hrefLang={other} lang={other} locale={other}>
            {t("Common.language")}
          </Link>
          <a className={`${primary} hidden h-10 px-5 md:flex`} href={downloadUrl()}>
            {t("Common.download")}
          </a>
        </span>
      </header>

      <main>
        <section className="hero">
          <div
            className={`${wrap} grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-20 lg:pb-24`}
          >
            <div>
              <p className="w-fit rounded-full bg-[#ebe6ff] px-3.5 py-1.5 font-bold text-[13px]">
                {t("Hero.label")}
              </p>
              <h1 className="mt-5 whitespace-pre-line font-extrabold text-[38px] leading-[1.12] tracking-tight sm:text-6xl lg:text-[50px] xl:text-[58px]">
                {t.rich("Hero.title", {
                  em: (chunks) => <span className="text-rose">{chunks}</span>,
                })}
              </h1>
              <p className="mt-6 max-w-lg whitespace-pre-line text-lg text-soft leading-relaxed">
                {t("Hero.description")}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  className={`${primary} flex h-13 w-full px-7 shadow-ink/25 shadow-lg sm:w-auto`}
                  href={downloadUrl()}
                >
                  {t("Common.download")}
                </a>
                <a className="font-bold underline underline-offset-4" href={REPO}>
                  GitHub
                </a>
              </div>
              <p className="mt-5 text-sm text-soft">{t("Hero.note")}</p>
            </div>
            <Comparison />
          </div>
        </section>

        <section className="bg-tint py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={heading}>{t("Demo.title")}</h2>
            <p className="mx-auto mt-4 mb-8 max-w-xl text-balance text-center text-soft">
              {t("Demo.description")}
            </p>
            <div className="mx-auto max-w-[960px]">
              <Demo />
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 sm:py-24`}>
          <h2 className={heading}>{t("Steps.title")}</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
            {STEPS.map((step, index) => (
              <li className="rounded-2xl border border-line p-6" key={step}>
                <span className="grid size-9 place-items-center rounded-full bg-pink font-extrabold">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-bold text-lg">{t(`Steps.${step}.title`)}</h3>
                <p className="mt-1.5 text-soft">{t(`Steps.${step}.body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-tint py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className={heading}>{t("Questions.title")}</h2>
            <div className="mt-8 divide-y divide-line border-line border-y">
              {QUESTIONS.map((question) => (
                <details className="group" key={question}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold">
                    {t(`Questions.${question}.q`)}
                    <Plus
                      aria-hidden="true"
                      className="size-5 shrink-0 transition-transform group-open:rotate-45"
                    />
                  </summary>
                  <p className="pr-9 pb-6 text-soft leading-relaxed">
                    {t(`Questions.${question}.a`)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 sm:py-24`}>
          <div className="flex flex-col items-center rounded-3xl bg-ink px-6 py-14 text-center text-white">
            <Image alt="" className="rounded-full" height={112} src="/icon-512.png" width={112} />
            <h2 className={`${heading} mt-4`}>{t("Closing.title")}</h2>
            <a
              className={`${button} mt-8 flex h-13 bg-pink px-7 text-ink hover:bg-white`}
              href={downloadUrl()}
            >
              {t("Common.download")}
            </a>
          </div>
        </section>
      </main>

      <footer
        className={`${wrap} flex flex-wrap items-center justify-between gap-4 border-line border-t py-8 text-sm text-soft`}
      >
        <span>© 2027 piro0919</span>
        <span className="flex items-center gap-6">
          <a className="inline-flex items-center gap-1.5" href="https://buymeacoffee.com/piro0919">
            <Coffee aria-hidden="true" className="size-4" />
            Buy Me a Coffee
          </a>
          <a href={REPO}>GitHub</a>
        </span>
      </footer>
    </>
  );
}
