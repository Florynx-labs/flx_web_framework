import { defineConfig, tailwindPlugin } from "@florynx-labs/flx";

export default defineConfig({
  app: { name: "FLXDesk" },
  server: { port: 3001, host: "localhost" },
  seo: { sitemap: true, robots: true, openGraph: true },
  favicon: "/favicon.webp",
  plugins: [
    tailwindPlugin()
  ],
});
