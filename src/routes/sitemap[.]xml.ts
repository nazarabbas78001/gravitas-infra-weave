import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/sister/gra-energy", changefreq: "monthly", priority: "0.8" },
          { path: "/sister/gra-energy/solar", changefreq: "monthly", priority: "0.7" },
          { path: "/sister/gra-energy/heis", changefreq: "monthly", priority: "0.7" },
          { path: "/sister/geo-resources", changefreq: "monthly", priority: "0.8" },
          { path: "/sister/geo-resources/pcps", changefreq: "monthly", priority: "0.7" },
          { path: "/sister/geo-resources/laser", changefreq: "monthly", priority: "0.7" },
          { path: "/why-choose-us", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
        ];
        const urls = entries
          .map(
            (e) =>
              `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
