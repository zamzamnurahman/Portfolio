import { getCollection } from "astro:content";

const entries = await getCollection("projects", ({ data }) => !data.archived);

/** Without archived projects, in the order set in the CMS. `slug` is the URL segment: /projects/<slug>/ */
export const projects = entries
  .map(({ id, data }) => ({ slug: id, ...data }))
  .sort((a, b) => (a.order === b.order ? a.slug.localeCompare(b.slug) : a.order - b.order));

export type Project = (typeof projects)[number];
