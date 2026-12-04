import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(new URL(siteUrl).origin),
  title: { default: "DREAM CITY RP | Your City. Your Story.", template: "%s | DREAM CITY RP" },
  description: "Discover DREAM CITY RP, a roleplay world built for the stories you want to tell.",
  openGraph: { title: "DREAM CITY RP", description: "Your City. Your Story. Your Destiny.", type: "website" },
  twitter: { card: "summary_large_image", title: "DREAM CITY RP", description: "Your City. Your Story. Your Destiny." },
};

export const viewport: Viewport = { themeColor: "#060917" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" style={{ "--cityscape": `url('${process.env.NEXT_PUBLIC_BASE_PATH || ""}/cityscape.svg')` } as React.CSSProperties}><body><SiteProvider>{children}</SiteProvider></body></html>;
}
