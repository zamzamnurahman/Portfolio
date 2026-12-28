import { getEntry } from "astro:content";

export const settings = (await getEntry("settings", "settings"))!.data;
