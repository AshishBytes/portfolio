import type { Metadata, Viewport } from "next";
import { site } from "@repo/config";
import "./globals.css";

const description = `${site.name}'s Instagram portfolio, creator profile, platforms, and contact links.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.linksOrigin),
  title: `${site.name} — Instagram portfolio`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.linksOrigin,
    title: `${site.name} — Instagram portfolio`,
    description,
    siteName: site.brand,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} links` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Instagram portfolio`,
    description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0b0b0b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="atmosphere" aria-hidden="true">
          <div className="atmosphere-grain" />
        </div>
        {children}
      </body>
    </html>
  );
}
