/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in Vercel to the live domain. */
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ramasaikiran.com"
).replace(/\/$/, "");
