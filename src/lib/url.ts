const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

/**
 * Prefix an internal path with the site base ("/Portfolio").
 * Use it for every internal link and every file in public/.
 * Full URLs, mailto: links, and #anchors are returned unchanged.
 */
export function withBase(path: string): string {
  if (/^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${base}/${path.replace(/^\/+/, "")}`;
}
