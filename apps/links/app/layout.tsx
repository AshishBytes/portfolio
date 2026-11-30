import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@repo/config";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

const description = `${site.name}'s creator profile, platforms, and contact links.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.linksOrigin),
  title: `${site.name} — Creator profile`,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.linksOrigin,
    title: `${site.name} — Creator profile`,
    description,
    siteName: site.brand,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} links` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Creator profile`,
    description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${plex.variable}`}>
      <body>
        <div className="atmosphere" aria-hidden="true">
          <div className="atmosphere-glow" />
          <div className="atmosphere-vignette" />
          <div className="atmosphere-grain" />
        </div>
        {children}
      </body>
    </html>
  );
}
