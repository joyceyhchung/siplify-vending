/** Prefix links and assets for a GitHub Pages project site; root hosting also works. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const withBase = (path: string) => `${base}/${path.replace(/^\/+/, '')}`;
export const pagePath = (pathname: string) => base && pathname.startsWith(base + '/') ? pathname.slice(base.length) : pathname;
export const absoluteUrl = (path: string, site: URL | undefined) => {
  if (!site) throw new Error('Astro site URL not configured');
  return new URL(withBase(path), site).href;
};
