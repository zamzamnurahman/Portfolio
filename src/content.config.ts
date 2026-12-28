import { existsSync } from "node:fs";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The content is edited at /admin/ (fields: public/admin/config.yml). When a
// field changes there, change it here too. Invalid content fails the build, so
// it never reaches the live site.

const text = z.string().trim().min(1);
const localized = z.object({ en: text, id: text });
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM, e.g. 2024-06");
const link = z.url({ protocol: /^https?$/ });
const image = text.refine(
  (path) => /^https:\/\//.test(path) || (path.startsWith("/") && existsSync(`public${path}`)),
  "This image is not in public/ and is not an https URL",
);

/** The CMS saves an optional field that was left empty as "", null, [] or { en: "", id: "" }. */
const isEmpty = (value: unknown): boolean =>
  value == null || value === "" || (typeof value === "object" && Object.values(value).every(isEmpty));
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (isEmpty(value) ? undefined : value), schema.optional());

const projects = defineCollection({
  // The file name is the URL: /projects/<file name>/
  loader: glob({ base: "./src/content/projects", pattern: "*.json" }),
  schema: z.object({
    title: text,
    /** Kept in the CMS, but left out of the site: no card and no detail page. */
    archived: z.boolean().default(false),
    /** Position in the list, set by dragging in the CMS. */
    order: z.number().default(Infinity),
    kind: localized,
    description: localized,
    image,
    /** Background behind the image, picked from the app's own colours. */
    tint: text,
    tags: z.array(text),
    /** Optional link to a repo, store page or demo. */
    link: optional(link),
    detail: z.object({
      /** The problem in one sentence. */
      problem: localized,
      /** The answer in one sentence. */
      solution: localized,
      /** Background: who has the problem and what makes it hard. */
      context: localized,
      /** Sub-problems and how the app answers them. */
      solutions: z.array(z.object({ question: localized, answer: localized })),
      /** Main path through the app, in order. */
      flow: z.array(localized),

      // Empty ones are hidden on the live site and shown as reminders in `npm run dev`.
      role: optional(localized),
      /** Technical choices: what was picked, what else was possible, and why. */
      decisions: optional(z.array(z.object({ choice: localized, alternatives: localized, reason: localized }))),
      outcome: optional(localized),
      lessons: optional(localized),
    }),
  }),
});

const siteFile = (name: string) => glob({ base: "./src/content/site", pattern: `${name}.json` });

const profile = defineCollection({
  loader: siteFile("profile"),
  schema: z.object({
    name: text,
    /** Transparent cut-out, 890x960. */
    portrait: image,
    role: localized,
    /** The headline, broken into lines by hand for each language. */
    tagline: z.object({ en: z.array(text).min(1), id: z.array(text).min(1) }),
    /** The word of the tagline shown in blue. */
    taglineAccent: localized,
    intro: localized,
    aboutLead: localized,
    about: z.array(localized),
    /** The phone in the footer. */
    phone: z.object({ words: z.array(text).min(1), place: text }),
    socials: z.array(
      z.object({
        label: text,
        handle: text,
        href: link,
        icon: z.enum(["linkedin", "github", "instagram", "gdev", "x", "facebook"]),
      }),
    ),
  }),
});

const stack = defineCollection({
  loader: siteFile("stack"),
  schema: z.object({
    items: z.array(
      z.object({
        name: text,
        icon: image,
        /** Black icon: inverted in dark mode. */
        mono: z.boolean().optional(),
      }),
    ),
  }),
});

const experience = defineCollection({
  loader: siteFile("experience"),
  schema: z.object({
    groups: z.array(
      z.object({
        title: localized,
        /** Newest first. */
        items: z.array(
          z.object({
            start: month,
            /** Empty for a current position ("Present"). */
            end: optional(month),
            company: text,
            /** Square logo. */
            logo: image,
            role: localized,
            location: optional(localized),
            points: z.array(localized),
          }),
        ),
      }),
    ),
  }),
});

const labels = <K extends string>(...keys: K[]) =>
  z.object(Object.fromEntries(keys.map((key) => [key, localized])) as Record<K, typeof localized>);

const siteText = defineCollection({
  loader: siteFile("text"),
  schema: z.object({
    meta: labels("title", "description"),
    nav: labels("projects", "stack", "experience", "about", "contact", "switch", "dark"),
    hero: labels("ctaPrimary", "ctaSecondary", "connect"),
    projects: labels("title", "subtitle", "read"),
    project: labels(
      "back", "about", "problem", "solution", "role", "process", "flow", "decisions",
      "alternatives", "outcome", "lessons", "visit", "next", "imageAlt",
    ),
    stack: labels("title", "subtitle"),
    experience: labels("title", "subtitle", "present"),
    about: labels("title"),
    contact: labels(
      "title", "subtitle", "name", "email", "message", "trap", "send", "sending", "success", "error",
    ),
    footer: labels("built", "and", "top"),
    notFound: labels("title", "body", "home"),
  }),
});

const settings = defineCollection({
  loader: siteFile("settings"),
  schema: z.object({
    /** Shown when the site is shared, 1200x630. */
    ogImage: image,
    /** Google Apps Script endpoint that writes contact messages to a Google Sheet. */
    contactEndpoint: link,
  }),
});

export const collections = { projects, profile, stack, experience, siteText, settings };
