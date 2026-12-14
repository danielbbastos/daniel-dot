import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import ScrollReveals from "@/components/ScrollReveals";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Daniel Bastos — iOS developer",
    template: "%s · Daniel Bastos",
  },
  description:
    "Daniel Bastos — iOS developer from Portugal. I design and ship native apps for iPhone, iPad and Mac with Swift, SwiftUI, SwiftData and Metal.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${plexMono.variable}`}>
        <SiteNav />
        <ScrollReveals />
        <main>{children}</main>
        <footer className="site-footer">
          <p>made with care by Daniel Bastos · {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
