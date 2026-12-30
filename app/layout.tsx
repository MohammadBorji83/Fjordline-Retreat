import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { Brand, Icon } from "@/components/ui";
import { Menu, Navigation } from "@/components/Navigation";
import { origin } from "@/lib/meta";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#172321" };
export const metadata: Metadata = {
  metadataBase: new URL(origin || "http://localhost:3000"),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          href="/assets/newsreader.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <div className="bar">
            <Brand />
            <Navigation label="Primary" />
            <Link
              prefetch={false}
              href="/book"
              className="button reserve"
              aria-label="Book your stay"
            >
              Book <span>your stay</span>
              <Icon name="diag" />
            </Link>
            <Menu />
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap">
            <div className="split">
              <Brand />
              <em>Find your quiet.</em>
            </div>
            <Navigation label="Footer" />
            <div className="split small">
              <span>Fjordline · A fictional retreat in Northern Norway</span>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
