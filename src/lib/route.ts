type Route = { page: "home" } | { page: "project"; slug: string };

/**
 * The page is kept in the URL hash, so a static host needs no rewrite rules. "#about" and the like are places on the
 * home page.
 */
export function parseRoute(hash: string): Route {
  const slug = /^#\/projects\/([a-z0-9-]+)$/.exec(hash)?.[1];
  return slug ? { page: "project", slug } : { page: "home" };
}
