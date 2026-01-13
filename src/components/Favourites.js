// src/lib/favourites.js
const KEY = 'rp-favourites';

export function getFavourites() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
export function toggleFavourite(item) {
  const favs = getFavourites();
  const exists = favs.some((f) => f.diplomaId === item.diplomaId && f.moduleId === item.moduleId);
  const next = exists ? favs.filter((f) => !(f.diplomaId === item.diplomaId && f.moduleId === item.moduleId)) : [...favs, item];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
export function isFavourite(item) {
  return getFavourites().some((f) => f.diplomaId === item.diplomaId && f.moduleId === item.moduleId);
}