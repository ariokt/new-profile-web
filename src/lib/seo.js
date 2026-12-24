// Shared search and social metadata. Next.js replaces (rather than merges) a parent's
// openGraph object, so every page spreads baseOpenGraph to keep the site name.

// Public URL of the site, read at build time:
// 1. SITE_URL, when set by hand (e.g. SITE_URL=https://example.com), wins.
// 2. On Vercel, VERCEL_PROJECT_PRODUCTION_URL is the project's production domain:
//    its shortest custom domain, or the vercel.app one when there is none. It has no protocol.
// 3. Otherwise (local builds) the current production URL.
function resolveSiteUrl() {
  const fromEnv =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  return (fromEnv || 'https://ariowaskita.vercel.app').replace(/\/+$/, '');
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = 'Ario Waskita';

export const baseOpenGraph = {
  siteName: SITE_NAME,
  locale: 'en_US',
  type: 'website',
};
