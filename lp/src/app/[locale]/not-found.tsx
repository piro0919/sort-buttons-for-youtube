import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

export default function NotFound(): ReactNode {
  const t = useTranslations("Common");

  return (
    <main className="hero flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-extrabold text-3xl">{t("notFound")}</h1>
      <Link className="underline underline-offset-4" href="/">
        {t("home")}
      </Link>
    </main>
  );
}
