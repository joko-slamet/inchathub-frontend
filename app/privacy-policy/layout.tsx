import type { Metadata } from "next";
import { getSiteContent, defaultLocale } from "@/content/site-content";

const siteUrl = "https://inchathub.com";

// Metadata is static (build/module-load time), so it always reflects the
// default locale for crawlers, unlike the page content itself, which is
// locale-correct on first paint via a server-resolved cookie (app/layout.tsx).
const { privacy } = getSiteContent(defaultLocale);

export const metadata: Metadata = {
  title: `${privacy.heading} — ChatHub`,
  description: privacy.subheading,
  openGraph: {
    title: `${privacy.heading} — ChatHub`,
    description: privacy.subheading,
    url: `${siteUrl}/privacy-policy`,
    siteName: "ChatHub",
    locale: "id_ID",
    type: "website",
  },
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
