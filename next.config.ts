import type { NextConfig } from "next";
import { defaultLocale } from "./app/i18n/config";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const githubPagesBasePath = "/anatomy";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath: githubPagesBasePath,
        assetPrefix: githubPagesBasePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  turbopack: {
    root: process.cwd(),
  },
  // Every route lives under /[locale], so `app/[locale]/layout.tsx` is the root
  // layout and there is no page at `/`. Send bare visits to the default
  // language. (Accept-Language negotiation would need middleware, which the
  // Cloudflare/vinext target does not run — the in-app switcher covers it.)
  ...(isGitHubPages
    ? {}
    : {
        async redirects() {
          return [{ source: "/", destination: `/${defaultLocale}`, permanent: false }];
        },
      }),
};

export default nextConfig;
