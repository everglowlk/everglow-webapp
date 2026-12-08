import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { DM_Sans, Righteous } from "next/font/google";
import { SITE_URL, brand, seo } from "@/content/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Effects } from "@/components/providers/Effects";
import { Nav, NavBar } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const righteous = Righteous({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-righteous",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: seo.home.title,
  description: seo.home.description,
  applicationName: brand.name,
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_LK",
    title: seo.home.title,
    description: seo.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.home.title,
    description: seo.home.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#040f0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${righteous.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Flags JS before first paint so scroll-reveal content never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll>
          <Suspense fallback={<NavBar />}>
            <Nav />
          </Suspense>
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
        <Effects />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
