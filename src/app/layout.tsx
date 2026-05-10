import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/anim/ScrollProgress";
import GlobalBackground from "@/components/anim/GlobalBackground";
import ChatWidget from "@/components/chat/ChatWidget";
import { owner, siteDescription, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Software & KI-Automation`,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "Softwareentwicklung",
    "Webentwicklung",
    "KI-Automatisierung",
    "Prozessautomatisierung",
    "KI-Chatbot",
    "Dashboard",
    "Internes Tool",
    "Freelance Entwickler",
    "Next.js",
    "Kahriga AI Solutions",
  ],
  authors: [{ name: owner.name }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName,
    title: `${siteName} — Software & KI-Automation`,
    description:
      "Software, die wirkt. Automation, die bleibt. Webseiten, Software und KI-Automatisierungen — direkt vom Entwickler.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${siteName} — Freelance Softwareentwicklung & KI-Automation`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Software & KI-Automation`,
    description:
      "Software, die wirkt. Automation, die bleibt. Webseiten, Software und KI-Automatisierungen — direkt vom Entwickler.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#FAFBFD",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteName,
  description: siteDescription,
  url: siteUrl,
  founder: {
    "@type": "Person",
    name: owner.name,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: owner.street,
    addressCountry: owner.country,
  },
  email: owner.email,
  telephone: owner.phone,
  areaServed: { "@type": "Country", name: "Germany" },
  serviceType: [
    "Softwareentwicklung",
    "Webentwicklung",
    "KI-Automatisierung",
    "Prozessautomatisierung",
    "KI-Chatbots",
    "Dashboards",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="bg-base">
      <body className="min-h-screen text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Zum Inhalt springen
        </a>
        <GlobalBackground />
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
        <ChatWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
