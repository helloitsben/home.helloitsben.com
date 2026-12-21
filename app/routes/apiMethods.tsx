import type { SocialLink } from "~/models/socialLink";
import type { SitePost } from "~/models/sitePost";
import { ApiConfig } from "~/models/apiConfig";

/**
 * Get all Links
 * @returns an Array of Links
 */
export async function getAllLinks(): Promise<SocialLink[]> {

  const resource = new URL(ApiConfig.RESOURCE_LINKS, ApiConfig.BASE_URL);

  const res = await fetch(resource, {
    headers: { Accept: "application/json" },
  });
  let links: SocialLink[] = [];

  if (res.ok) {
    const data: unknown = await res.json();

    if (Array.isArray(data)) {
      links = data as SocialLink[];
    }
  }

  return links;
}

/**
 * Get the about section
 */
export async function getAbout(): Promise<SitePost[]> {

  const aboutSection = await getSitePosts(ApiConfig.RESOURCE_ABOUT)

  return aboutSection;
}

/**
 * Get the experience section
 */
export async function getExperience(): Promise<SitePost[]> {

  const aboutSection = await getSitePosts(ApiConfig.RESOURCE_EXPERIENCE)

  return aboutSection;
}

/**
 * Get the hobby section
 */
export async function getHobby(): Promise<SitePost[]> {

  const aboutSection = await getSitePosts(ApiConfig.RESOURCE_HOBBY)

  return aboutSection;
}

/**
 * Get the site posts
 */
async function getSitePosts(apiRoute: string): Promise<SitePost[]> {

  const resource = new URL(apiRoute, ApiConfig.BASE_URL);

  const res = await fetch(resource.href, {
    headers: { Accept: "application/json" },
  });
  let sitePosts: SitePost[] = [];

  if (res.ok) {
    const data: unknown = await res.json();

    if (Array.isArray(data)) {
      sitePosts = data as SitePost[];
    }
  }

  return sitePosts;
}