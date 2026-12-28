import { getEntry } from "astro:content";
import type { Lang } from "../i18n/ui";

export const experienceGroups = (await getEntry("experience", "experience"))!.data.groups;

type Experience = (typeof experienceGroups)[number]["items"][number];

/** e.g. "Jun 2024 – Sekarang" */
export function formatPeriod(item: Experience, lang: Lang, present: string): string {
  const month = (value: string) =>
    new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01`));
  return `${month(item.start)} – ${item.end ? month(item.end) : present}`;
}
