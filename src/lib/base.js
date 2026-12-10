/**
 * The site can be served from the domain root (kaleidoarchitects.com) or from a
 * sub-path (GitHub Pages: /KALEIDO-ARCHITECTS/). Build every internal URL with url().
 */
export const BASE = import.meta.env.BASE_URL;
export const url = (path = '') => BASE + String(path).replace(/^\//, '');

/** Current path relative to the site root, e.g. '/privacy-policy'. */
export const routePath = () => '/' + window.location.pathname.slice(BASE.length).replace(/\/$/, '');
