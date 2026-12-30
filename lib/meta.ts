import type { Metadata } from "next";
import { routes, pathFor, type Page } from "./routes";

export const origin = process.env.SITE_URL
  ? new URL(process.env.SITE_URL).origin
  : undefined;
export function meta(page: Page): Metadata {
  const [, name, description] = routes[page];
  const title = name + (page === "index" ? "" : " | Fjordline");
  const url = origin ? origin + pathFor(page) : undefined;
  const images = [
    {
      url: (origin || "") + "/assets/share.jpg",
      width: 1200,
      height: 630,
      alt: "Twilight on the fjord at Fjordline",
    },
  ];
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: origin ? undefined : { index: false, follow: false },
    openGraph: {
      type: "website",
      title,
      description,
      images,
      url,
      siteName: "Fjordline",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
