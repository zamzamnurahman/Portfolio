import { getEntry } from "astro:content";

export const stack = (await getEntry("stack", "stack"))!.data.items;
