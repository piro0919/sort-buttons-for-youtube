import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Chip } from "./chips";

const SORTS = ["latest", "popular", "oldest"] as const;

/** The chip bar without and with the extension. */
export function Comparison(): ReactNode {
  const t = useTranslations("Channel");
  const row = "mt-3 flex gap-1 sm:gap-2";
  const half = "px-3 py-5 sm:px-6";

  return (
    <div className="divide-y divide-line rounded-xl border border-line">
      <div className={half}>
        <p className="text-sm text-soft">{t("before")}</p>
        <div className={row}>
          <Chip menu>{t("latest")}</Chip>
          <Chip>{t("members")}</Chip>
          <Chip>{t("public")}</Chip>
        </div>
        <div className="mt-2 w-36 rounded-xl bg-white py-2 font-page text-[#0f0f0f] text-[13px] shadow-[0_4px_32px_rgba(0,0,0,.1)] sm:text-sm">
          {SORTS.map((sort) => (
            <p className="px-4 py-1.5" key={sort}>
              {t(sort)}
            </p>
          ))}
        </div>
      </div>
      <div className={half}>
        <p className="text-sm text-soft">{t("after")}</p>
        <div className={row}>
          {SORTS.map((sort) => (
            <Chip key={sort} selected={sort === "latest"}>
              {t(sort)}
            </Chip>
          ))}
          <Chip>{t("members")}</Chip>
          <Chip>{t("public")}</Chip>
        </div>
      </div>
    </div>
  );
}
