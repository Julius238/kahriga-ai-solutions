/**
 * Site-wide constants. Override the URL by setting NEXT_PUBLIC_SITE_URL
 * in `.env.local` once a real domain is wired up.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://kahriga-ai-solutions.de";

export const siteName = "Kahriga AI Solutions";

export const siteDescription =
  "Freelance Softwareentwickler & KI-Automation-Experte. Webseiten, Software, KI-Chatbots, Dashboards und Prozessautomatisierung — direkt vom Entwickler, ohne Vertriebs-Layer.";

export const owner = {
  name: "Julius Eggert",
  email: "placeholder@example.com",
  phone: "+4917630722678",
  phoneDisplay: "0176 30722678",
  street: "Arno-Esch Str. 24",
  country: "DE",
};
