const raw = process.env.SITE_URL?.trim() || 'https://metaarc.com';
const url = new URL(raw);
if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
  throw new Error('SITE_URL must be a full HTTP(S) origin without a path or credentials.');
}
export const SITE_URL = url.origin;
