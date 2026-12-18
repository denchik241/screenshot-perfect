// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Inside Lovable the app builds for Lovable hosting. Anywhere else (GitHub Actions, a local
// machine) `npm run build` makes a plain static site in dist/ with relative paths, so it can
// be served from /<repository>/ on GitHub Pages.
const insideLovable =
  process.env["LOVABLE_SANDBOX"] === "1" || !!process.env["DEV_SERVER__PROJECT_PATH"];
const staticBuild = !insideLovable && process.argv.includes("build");

export default defineConfig(
  staticBuild
    ? {
        nitro: false,
        tanstackStart: {
          server: { entry: "server" },
          // The folder name is only known in the browser; see src/router.tsx.
          router: { basepath: "/" },
          prerender: { enabled: true, crawlLinks: false },
          pages: [{ path: "/" }],
        },
        vite: {
          base: "./",
          environments: {
            client: { build: { outDir: "dist" } },
            ssr: { build: { outDir: "node_modules/.cache/static-ssr" } },
          },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
