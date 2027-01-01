"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { Chip } from "./chips";
import { type Scene, Thumbnail } from "./thumbnail";

const SORTS = ["latest", "popular", "oldest"] as const;
const FILTERS = ["members", "public"] as const;

type Sort = (typeof SORTS)[number];
type Filter = (typeof FILTERS)[number];

/** Newest first. */
const VIDEOS: { length: string; members?: boolean; scene: Scene; views: number }[] = [
  { length: "12:08", members: true, scene: "jar", views: 1 },
  { length: "8:41", scene: "coat", views: 3 },
  { length: "15:27", scene: "spools", views: 2 },
  { length: "31:50", members: true, scene: "tray", views: 4 },
  { length: "4:56", scene: "shirt", views: 5 },
  { length: "6:13", scene: "sewing", views: 6 },
];

const ORDER: Record<Sort, typeof VIDEOS> = {
  latest: VIDEOS,
  popular: VIDEOS.toSorted((a, b) => b.views - a.views),
  oldest: VIDEOS.toReversed(),
};

export function Demo(): ReactNode {
  const t = useTranslations("Channel");
  const [on, setOn] = useState(true);
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState<Sort>("latest");
  const [filter, setFilter] = useState<Filter>();
  const videos = ORDER[sort].filter(
    (video) => !filter || (filter === "members") === (video.members === true),
  );

  return (
    <div>
      <div className="mx-auto flex w-fit rounded-full bg-white p-1 shadow-ink/10 shadow-md">
        {[false, true].map((value) => (
          <button
            aria-pressed={on === value}
            className={`h-10 cursor-pointer rounded-full px-5 font-bold text-sm transition-colors ${on === value ? "bg-ink text-white" : "text-soft hover:text-ink"}`}
            key={String(value)}
            onClick={() => {
              setOn(value);
              setOpen(false);
            }}
            type="button"
          >
            {t(value ? "after" : "before")}
          </button>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white font-page text-[#0f0f0f] shadow-2xl shadow-ink/15 sm:rounded-2xl">
        <div className="flex h-10 items-center gap-1.5 bg-[#e9e6f2] px-4">
          <span className="size-2.5 rounded-full bg-[#c9c3dd]" />
          <span className="size-2.5 rounded-full bg-[#c9c3dd]" />
          <span className="size-2.5 rounded-full bg-[#c9c3dd]" />
          <span className="ml-3 flex h-6 flex-1 items-center rounded-full bg-white px-4 text-[#606060] text-xs">
            www.youtube.com
          </span>
        </div>
        <div className="px-3 pt-5 pb-6 sm:px-10 sm:pt-8 sm:pb-10">
          <div className="flex items-center gap-3 sm:gap-5">
            <Image
              alt=""
              className="size-14 rounded-full sm:size-24"
              height={96}
              src="/icon-192.png"
              width={96}
            />
            <div>
              <p className="font-bold text-lg sm:text-3xl">{t("name")}</p>
              <p className="text-[#606060] text-xs sm:mt-1 sm:text-sm">@button-box</p>
            </div>
          </div>
          <div className="mt-4 flex gap-5 border-[#e5e5e5] border-b font-medium text-[#606060] text-[13px] sm:mt-6 sm:gap-7 sm:text-base">
            <span className="pb-2.5">{t("home")}</span>
            <span className="-mb-px border-[#0f0f0f] border-b-2 pb-2.5 text-[#0f0f0f]">
              {t("videos")}
            </span>
            <span className="pb-2.5">{t("playlists")}</span>
          </div>

          <div className="relative mt-3 flex gap-1 sm:mt-4 sm:gap-2">
            {on ? (
              SORTS.map((one) => (
                <Chip key={one} onClick={() => setSort(one)} selected={sort === one}>
                  {t(one)}
                </Chip>
              ))
            ) : (
              <Chip expanded={open} menu onClick={() => setOpen(!open)}>
                {t(sort)}
              </Chip>
            )}
            {FILTERS.map((one) => (
              <Chip
                key={one}
                onClick={() => setFilter(filter === one ? undefined : one)}
                selected={filter === one}
              >
                {t(one)}
              </Chip>
            ))}
            {open && (
              <>
                {/* A press anywhere else closes the menu. */}
                <button
                  aria-label={t("close")}
                  className="fixed inset-0 z-10 cursor-default"
                  onClick={() => setOpen(false)}
                  tabIndex={-1}
                  type="button"
                />
                <div className="absolute top-full left-0 z-20 mt-2 w-36 rounded-xl bg-white py-2 shadow-[0_4px_32px_rgba(0,0,0,.18)]">
                  {SORTS.map((one) => (
                    <button
                      className="block w-full cursor-pointer px-4 py-2.5 text-left text-sm hover:bg-[#f2f2f2]"
                      key={one}
                      onClick={() => {
                        setSort(one);
                        setOpen(false);
                      }}
                      type="button"
                    >
                      {t(one)}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <ul className="mt-4 grid min-h-[430px] grid-cols-2 content-start gap-x-3 gap-y-5 sm:mt-6 sm:min-h-[520px] sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8">
            {videos.map(({ length, members, scene }) => (
              <li key={scene}>
                <div className="relative">
                  <Thumbnail scene={scene} />
                  <span className="absolute right-1 bottom-1 rounded bg-black/75 px-1 py-0.5 font-medium text-[10px] text-white leading-none sm:right-2 sm:bottom-2 sm:text-xs">
                    {length}
                  </span>
                </div>
                <p className="mt-2 font-medium text-[13px] leading-snug sm:mt-3 sm:text-base">
                  {t(`list.${scene}.title`)}
                </p>
                <p className="mt-0.5 text-[#606060] text-[11px] sm:mt-1 sm:text-sm">
                  {t(`list.${scene}.meta`)}
                </p>
                {members && (
                  <p className="mt-0.5 flex items-center gap-1 font-medium text-[#107516] text-[11px] sm:text-xs">
                    <Star aria-hidden="true" className="size-3 fill-current" />
                    {t("members")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
