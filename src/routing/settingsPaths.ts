/** Base path shared by Settings links, redirects, and nested routes. */
export const SETTINGS_BASE_PATH = "/settings";

/** Builds the canonical URL for one authenticated Settings destination. */
export function settingsPath(slug: string): string
{
  return `${SETTINGS_BASE_PATH}/${slug}`;
}