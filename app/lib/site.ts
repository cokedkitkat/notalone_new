// APP_URL is the full NOT ALONE app. Every "chat" button on this landing page opens it.
export const APP_URL = "https://notalone-community.vercel.app";
// SITE_URL is this landing page itself (set automatically on Vercel).
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
