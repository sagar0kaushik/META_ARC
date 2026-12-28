const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const raw = process.env.SITE_URL?.trim() || (productionHost ? `https://${productionHost}` : 'https://metaarc.com');
const url = new URL(raw);
if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
  throw new Error('SITE_URL must be a full HTTP(S) origin without a path or credentials.');
}
export const SITE_URL = url.origin;

// Leave space for base64 expansion and JSON under Vercel's 4.5 MB request cap.
const isVercel = process.env.VERCEL === '1' || Boolean(productionHost);
export const MAX_ENQUIRY_FILE_MB = isVercel ? 3 : 4;

// Test URLs and preview deployments should not appear in search results.
export const TEST_NOINDEX = isVercel && (process.env.VERCEL_ENV !== 'production' ||
  !process.env.SITE_URL?.trim() || url.hostname.endsWith('.vercel.app'));
