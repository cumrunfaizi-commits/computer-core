// Prefixes public-folder paths with the site's base URL so images and
// videos keep working when the site is hosted in a sub-folder
// (for example https://username.github.io/computer-core/).
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${String(path).replace(/^\//, "")}`;
