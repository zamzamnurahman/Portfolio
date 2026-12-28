import { getEntry } from "astro:content";

const { socials: links, ...rest } = (await getEntry("profile", "profile"))!.data;

export const profile = rest;
export const socials = links;
export type SocialIcon = (typeof socials)[number]["icon"];
