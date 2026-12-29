import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/urls';
export const GET: APIRoute = ({site}) => new Response(`User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml',site)}\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
