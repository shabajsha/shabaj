import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Every page here is built from local data, so the site is prerendered as plain static
// HTML. Cache Components (on by default in new Next 16 apps) is left off: it adds nothing
// for static content and turns an empty generateStaticParams (e.g. no published notes yet)
// into a build error.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Plugins are passed by name so they work with Turbopack. remark-gfm adds tables,
// strikethrough and autolinks to notes written in MDX.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
