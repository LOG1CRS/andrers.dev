import type { Metadata, Viewport } from "next";
import { Anybody } from "next/font/google";
import { person } from "@/lib/content";
import "@/prototype/styles.css";

const font = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font",
});

const description =
  "André Ruiz works at the intersection of product, software, and data, creating and leading technically complex digital products that solve meaningful problems and move the business forward.";

export const metadata: Metadata = {
  metadataBase: new URL("https://andrers.dev"),
  title: {
    default: person.name,
    template: `${person.name} · %s`,
  },
  description,
  keywords: [
    "Technical Product Management",
    "Product",
    "Data platforms",
    "Solution architecture",
    "Software engineering",
    "Guadalajara",
  ],
  authors: [{ name: person.fullName, url: "https://andrers.dev" }],
  creator: person.fullName,
  openGraph: {
    type: "website",
    url: "https://andrers.dev",
    siteName: person.name,
    title: `${person.name} · Product, software and data`,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} · Product, software and data`,
    description,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#01060b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        {children}
        {/* the scene needs JavaScript; without it the page keeps a still of the same hall */}
        <noscript>
          <style>{`body::before{background:#01060b url(/prototype/hall-wide.webp) center/cover}
@media (max-aspect-ratio:85/100){body::before{background-image:url(/prototype/hall-tall.webp)}}
.bar-menu{display:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
