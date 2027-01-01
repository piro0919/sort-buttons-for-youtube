import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Figtree, Noto_Sans_JP } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { routing } from "@/i18n/routing";
import { languageAlternates, localePath, ogLocale } from "@/i18n/urls";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

/* Japanese is split into 100+ unicode-range chunks, so preloading is off. */
const notoJp = Noto_Sans_JP({
  display: "swap",
  preload: false,
  variable: "--font-noto-jp",
  weight: ["400", "500", "700"],
});

export function generateStaticParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale }));
}

type LayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const path = localePath(locale);
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    metadataBase: new URL("https://sort-buttons-for-youtube.kkweb.io"),
    icons: {
      icon: [
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      siteName: "Sort Buttons for YouTube",
      title,
      description,
      url: path,
      locale: ogLocale(locale),
      alternateLocale: routing.locales.filter((one) => one !== locale).map(ogLocale),
    },
    twitter: { card: "summary_large_image", title, description },
    alternates: { canonical: path, languages: languageAlternates() },
  };
}

export default async function RootLayout({ children, params }: LayoutProps): Promise<ReactNode> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  // Without this the page renders dynamically and next-sitemap finds no routes.
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body className={`${figtree.variable} ${notoJp.variable} font-sans antialiased`}>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
