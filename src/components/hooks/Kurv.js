const STORAGE_KEY = "kurvdishes";

export function getKurv() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function persist(kurv) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(kurv));
}

export function isFavorite(dishId) {
  return getFavorites().some((d) => d.id === dishId);
}

export function addKurv(dish) {
  const kurv = getKurv();
  if (!kurv.some((d) => d.id === dish.id)) {
    kurv.push({ id: dish.id, title: dish.title, thumbnail: dish.image });
    persist(kurv);
  }
}

export function removeKurv(dishId) {
  const kurv = getKurv().filter((d) => d.id !== dishId);
  persist(kurv);
}