import { getEntry, type CollectionEntry } from "astro:content";

export const languages = {
  en: "English",
  id: "Indonesia",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

type SiteText = CollectionEntry<"siteText">["data"];

/** A label as "group.name", e.g. "nav.projects". */
export type UIKey = { [G in keyof SiteText]: `${G}.${keyof SiteText[G] & string}` }[keyof SiteText];

const siteText = (await getEntry("siteText", "text"))!.data;
const labels = Object.fromEntries(
  Object.entries(siteText).flatMap(([group, items]) =>
    Object.entries(items).map(([name, label]) => [`${group}.${name}`, label]),
  ),
) as Record<UIKey, Record<Lang, string>>;

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => labels[key][lang];
}

/** Project page path: "/projects/<slug>/" or "/id/projects/<slug>/". */
export function projectPath(lang: Lang, slug: string): string {
  return `${homePath(lang)}projects/${slug}/`;
}

/** Home path for a language: "/" for the default language, "/id/" otherwise. */
export function homePath(lang: Lang): string {
  return lang === defaultLang ? "/" : `/${lang}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "id" : "en";
}
