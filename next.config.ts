import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The demo used to live at the root and had its own contact page; keep shared links working.
    return [
      { source: "/meet-the-team-1", destination: "/demo/meet-the-team-1", permanent: false },
      { source: "/contact", destination: "/demo#quote", permanent: false },
      { source: "/demo/contact", destination: "/demo#quote", permanent: false },
    ];
  },
  async rewrites() {
    // The design system is a self-contained HTML export in public/design-system/.
    return [{ source: "/design-system", destination: "/design-system/index.html" }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
