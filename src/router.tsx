import { QueryClient } from "@tanstack/react-query";
import { createRouter, type LocationRewrite } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// The static build (GitHub Pages) uses a relative base and is served from /<repository>/.
// The folder the page was opened from is hidden from the router and added back to addresses.
function getPagesRewrite(): LocationRewrite | undefined {
  if (import.meta.env.BASE_URL !== "./" || typeof window === "undefined") return undefined;
  const { pathname, search, hash } = window.location;
  const directory = pathname.replace(/\/index\.html$/, "/");
  if (directory !== pathname) window.history.replaceState(null, "", directory + search + hash);
  const prefix = directory.replace(/\/$/, "");
  if (!prefix) return undefined;
  return {
    input: ({ url }) => {
      if (url.pathname === prefix || url.pathname.startsWith(`${prefix}/`)) {
        url.pathname = url.pathname.slice(prefix.length) || "/";
      }
      return url;
    },
    output: ({ url }) => {
      url.pathname = prefix + url.pathname;
      return url;
    },
  };
}

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  const pagesRewrite = getPagesRewrite();

  const router = createRouter({
    routeTree,
    ...(pagesRewrite ? { rewrite: pagesRewrite } : {}),
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
