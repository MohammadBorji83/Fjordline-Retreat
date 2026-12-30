import { pages, pathFor } from "@/lib/routes";
import { origin } from "@/lib/meta";
export function GET() {
  if (!origin)
    return new Response("No public site configured.", { status: 404 });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${origin}${pathFor(p)}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
