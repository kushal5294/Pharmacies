import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const routes = [
  "",
  "services",
  "vaccines",
  "resources",
  "about-us",
  "contact-us",
  "refill",
  "transfer",
  "auto-refill",
  "deliver",
  "talk-to-our-pharmacist",
  "special-packaging",
  "vitamins-and-supplements",
];

const sitemapPlugin = (pharmacyId: string): Plugin => ({
  name: "pharmacy-sitemap",
  generateBundle() {
    const domains: Record<string, string> = {
      southland: "southlandpharmacy.net",
      brighton: "brightonrxpharmacy.com",
      wayne: "waynerxdrugs.com",
    };
    const domain = domains[pharmacyId] ?? domains.wayne;
    const urls = routes
      .map((route) => `  <url><loc>https://${domain}/${route}</loc></url>`)
      .join("\n");

    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tailwindcss(), sitemapPlugin(env.VITE_PHARMACY_ID)],
  };
});
