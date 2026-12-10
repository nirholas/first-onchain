import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "@/lib/site";

const TITLE = "First: onchain creation studio for Solana";

export const metadata: Metadata = {
  title: { default: TITLE, template: "%s · First" },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(siteUrl()),
  applicationName: SITE_NAME,
  openGraph: { title: TITLE, description: SITE_DESCRIPTION, type: "website", siteName: SITE_NAME, url: "/" },
  twitter: { card: "summary", title: TITLE, description: SITE_DESCRIPTION }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Providers><Header />{children}<Footer /></Providers></body></html>;
}
