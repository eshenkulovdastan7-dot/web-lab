export function loadFilters() {
  try {
    return JSON.parse(localStorage.getItem("filters") ?? "{}");
  } catch {
    return {};
  }
}

export function saveFilters(filters) {
  localStorage.setItem("filters", JSON.stringify(filters));
}

export function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem("favorites") ?? "[]");
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

export function loadDraft() {
  return localStorage.getItem("draft") ?? "";
}

export function saveDraft(value) {
  localStorage.setItem("draft", value);
}

export function clearDraft() {
  localStorage.removeItem("draft");
}

export function countVisit() {
  const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
  sessionStorage.setItem("visits", String(visits));
  return visits;
}
