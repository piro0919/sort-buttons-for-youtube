import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Chip } from "./chips";

const SORTS = ["latest", "popular", "oldest"] as const;

/** The chip bar without and with the extension. */
export function Comparison(): ReactNode {
  const t = useTranslations("Channel");
  const card = "rounded-2xl border border-line bg-white px-3 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-7";
  const row = "mt-3 flex gap-1 sm:mt-4 sm:gap-2";

  return (
    <div>
      <div className={`${card} relative shadow-ink/5 shadow-lg`}>
        <p className="font-bold text-sm text-soft">{t("before")}</p>
        <div className={row}>
          <Chip menu size="large">
            {t("latest")}
          </Chip>
          <Chip size="large">{t("members")}</Chip>
          <Chip size="large">{t("public")}</Chip>
        </div>
        <div className="mt-2 w-36 rounded-xl bg-white py-2 font-page text-[#0f0f0f] text-[13px] shadow-[0_4px_32px_rgba(0,0,0,.14)] sm:text-sm">
          {SORTS.map((sort) => (
            <p className="px-4 py-1.5 sm:py-2" key={sort}>
              {t(sort)}
            </p>
          ))}
        </div>
      </div>
      <span className="relative z-10 mx-auto -my-3 grid size-11 place-items-center rounded-full bg-rose text-white ring-4 ring-white">
        <ArrowDown aria-hidden="true" className="size-5" strokeWidth={2.5} />
      </span>
      <div className={`${card} border-pink shadow-2xl shadow-rose/15`}>
        <p className="font-bold text-rose text-sm">{t("after")}</p>
        <div className={row}>
          {SORTS.map((sort) => (
            <Chip key={sort} selected={sort === "latest"} size="large">
              {t(sort)}
            </Chip>
          ))}
          <Chip size="large">{t("members")}</Chip>
          <Chip size="large">{t("public")}</Chip>
        </div>
      </div>
    </div>
  );
}
