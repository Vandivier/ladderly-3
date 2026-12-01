// Vanity URLs that forward to internal pages or external destinations.
// Kept as plain JS so next.config.js can import it directly.

export const LADDERLY_AGAINST_CANCER_PATH =
  '/blog/2026-11-29-ladderly-against-cancer'

/** @type {Record<string, string>} */
export const VANITY_URLS = {
  '/noelle': LADDERLY_AGAINST_CANCER_PATH,
  '/noel': LADDERLY_AGAINST_CANCER_PATH,
  '/fcancer': LADDERLY_AGAINST_CANCER_PATH,
  '/f-cancer': LADDERLY_AGAINST_CANCER_PATH,
}

/**
 * Builds Next.js redirect entries for all vanity URLs.
 * Non-permanent (307) so destinations can change without stale browser caches.
 * @returns {{ source: string, destination: string, permanent: boolean }[]}
 */
export const getVanityRedirects = () =>
  Object.entries(VANITY_URLS).map(([source, destination]) => ({
    source,
    destination,
    permanent: false,
  }))
