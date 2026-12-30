import type { Metadata, Viewport } from "next";
import "../index.css";

const SITE_URL = "https://sip-theory.manglamtechnicalagency.workers.dev";
const SITE_TITLE = "Sip Theory — Signature Drinks & Bakery Café";
const SITE_DESCRIPTION =
  "Explore 10 handcrafted creations at Sip Theory — Chocolate Mocha, Strawberry Crush, Mango Magic, Caramel Cloud, Belgian Waffle and Truffle Pastry.";

// react-doctor-disable-next-line react/only-export-components -- Next.js requires viewport export from layout.tsx
export const viewport: Viewport = {
  themeColor: "#301810",
};

// react-doctor-disable-next-line react/only-export-components -- Next.js requires metadata export from layout.tsx
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Sip Theory",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-card.jpg",
        width: 1200,
        height: 630,
        alt: "Sip Theory — Chocolate Mocha and handcrafted café menu preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/og-card.jpg",
        alt: "Sip Theory — Chocolate Mocha and handcrafted café menu preview",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
