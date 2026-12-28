import type { Lang, Localized } from "../i18n/ui";

// Source: CV 2026.
export const profile = {
  name: "Zamzam Nurahman",
  /** Transparent cut-out, 890x960. */
  portrait: "/img/zamzam-portrait.webp",
  role: {
    en: "Mobile Software Engineer, Android, iOS and Flutter",
    id: "Mobile Software Engineer, Android, iOS, dan Flutter",
  } satisfies Localized,
  /** The headline, broken into lines by hand for each language. */
  tagline: {
    en: ["I turn", "everyday problems", "into working", "mobile apps."],
    id: ["Saya mengubah", "masalah sehari-hari", "menjadi aplikasi", "yang berguna."],
  } satisfies Record<Lang, string[]>,
  /** The word of the tagline shown in blue. */
  taglineAccent: { en: "apps.", id: "aplikasi" } satisfies Localized,
  intro: {
    en: "About three years of building Android, iOS and Flutter apps. I currently develop a white-label mobile booking engine for 59 hotels at PT Sarana Digital Ritel.",
    id: "Sekitar tiga tahun membangun aplikasi Android, iOS, dan Flutter. Saat ini saya mengembangkan mobile booking engine white-label untuk 59 hotel di PT Sarana Digital Ritel.",
  } satisfies Localized,
  aboutLead: {
    en: "I'm a mobile software engineer based in Bandung, Indonesia, focused on clean architecture and smooth UX.",
    id: "Saya mobile software engineer di Bandung, Indonesia, yang berfokus pada arsitektur yang bersih dan UX yang mulus.",
  } satisfies Localized,
  about: [
    {
      en: "My work covers the whole path of an app, from implementing the UI and integrating APIs to CI/CD and releasing to the stores.",
      id: "Pekerjaan saya mencakup seluruh perjalanan aplikasi, mulai dari implementasi UI dan integrasi API hingga CI/CD dan rilis ke store.",
    },
    {
      en: "I hold a bachelor's degree in Informatics from Institut Teknologi Garut, and I'm an alumnus of Generasi GIGIH by GoTo (mobile engineering) and Bangkit Academy (machine learning).",
      id: "Saya lulusan Sarjana Informatika Institut Teknologi Garut, serta alumni Generasi GIGIH dari GoTo (mobile engineering) dan Bangkit Academy (machine learning).",
    },
  ] satisfies Localized[],
};

export type SocialIcon = "linkedin" | "github" | "instagram" | "gdev" | "x" | "facebook";

export const socials: { label: string; handle: string; href: string; icon: SocialIcon }[] = [
  {
    label: "LinkedIn",
    handle: "zamzam-nurahman",
    href: "https://www.linkedin.com/in/zamzam-nurahman",
    icon: "linkedin",
  },
  { label: "GitHub", handle: "@zamzamnurahman", href: "https://github.com/zamzamnurahman", icon: "github" },
  { label: "Google Developer", handle: "g.dev/zednr", href: "https://g.dev/zednr", icon: "gdev" },
  { label: "Instagram", handle: "@zamznn", href: "https://www.instagram.com/zamznn/", icon: "instagram" },
  { label: "X / Twitter", handle: "@zamzamnurahman", href: "https://twitter.com/zamzamnurahman", icon: "x" },
  {
    label: "Facebook",
    handle: "Zamzam Nurahman",
    href: "https://www.facebook.com/zamzamnrrahman.zamzamnrrahman/",
    icon: "facebook",
  },
];
