import { loadFilters, loadFavorites, saveFilters, saveFavorites } from "./storage.js";

let projects = [];
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let favorites = loadFavorites();
let onlyFavorites = false;
let searchTimer = null;
let initialized = false;

const projectsList = document.querySelector("#projects-list");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const categoryButtons = document.querySelectorAll(".filter-button");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const projectSearch = document.querySelector("#project-search");
const clearSearch = document.querySelector("#clear-search");
const favoritesButton = document.querySelector("#favorites-filter");
const favoritesCount = document.querySelector("#favorites-count");

function createProjectCard(project) {
  const article = document.createElement("article");
  article.classList.add("portfolio-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;

  const title = document.createElement("h3");
  title.classList.add("portfolio-card-title");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.classList.add("portfolio-card-text");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.classList.add("tags");
  project.technologies.forEach((technologyName) => {
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = technologyName;
    tags.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.classList.add("portfolio-card-meta");
  const rating = document.createElement("span");
  rating.textContent = "★ " + project.rating;
  const year = document.createElement("span");
  year.textContent = project.year;
  meta.append(rating, year);

  const favoriteButton = document.createElement("button");
  favoriteButton.classList.add("btn-");
  favoriteButton.type = "button";
  favoriteButton.textContent = favorites.includes(project.id) ? "♥" : "♡";
  favoriteButton.setAttribute("aria-pressed", String(favorites.includes(project.id)));
  favoriteButton.setAttribute("aria-label", "Добавить в избранное");
  favoriteButton.addEventListener("click", () => toggleFavorite(project.id));

  article.append(img, title, description, tags, meta, favoriteButton);
  return article;
}

function renderProjects(items, displayLimit = 4) {
  projectsList.replaceChildren();
  items.slice(0, displayLimit).forEach((project) => {
    projectsList.appendChild(createProjectCard(project));
  });
}

function filterProjects(items, selectedCategory = "all") {
  if (selectedCategory === "all") return items;
  return items.filter((project) => project.category === selectedCategory);
}

function filterByTechnology(items, selectedTechnology = "all") {
  if (selectedTechnology === "all") return items;
  return items.filter((project) => project.technologies.includes(selectedTechnology));
}

function sortProjects(items, selectedSort = "default") {
  const sorted = [...items];
  if (selectedSort === "title-asc") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else if (selectedSort === "title-desc") sorted.sort((a, b) => b.title.localeCompare(a.title));
  else if (selectedSort === "rating") sorted.sort((a, b) => b.rating - a.rating);
  else if (selectedSort === "year") sorted.sort((a, b) => b.year - a.year);
  return sorted;
}

function searchProjects(items, query = "") {
  const searchText = query.trim().toLowerCase();
  return items.filter((project) =>
    project.title.toLowerCase().includes(searchText) ||
    project.description.toLowerCase().includes(searchText) ||
    project.technologies.some((item) => item.toLowerCase().includes(searchText))
  );
}

function updateCounter(count) {
  const displayed = Math.min(count, limit);
  countElement.textContent = `Найдено: ${count} из ${projects.length}. Показано: ${displayed}`;
}

function updateProjects() {
  if (!projectsList) return;
  let filtered = searchProjects(projects, projectSearch.value);
  filtered = filterProjects(filtered, category);
  filtered = filterByTechnology(filtered, technology);
  filtered = sortProjects(filtered, sortBy);
  if (onlyFavorites) filtered = filtered.filter((project) => favorites.includes(project.id));

  renderProjects(filtered, limit);
  updateCounter(filtered.length);
  emptyState.classList.toggle("hidden", projects.length === 0 || filtered.length !== 0);
  showMoreButton.classList.toggle("hidden", limit >= filtered.length);
  favoritesCount.textContent = favorites.length;
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter((item) => item !== id)
    : [...favorites, id];
  saveFavorites(favorites);
  updateProjects();
}

function saveCurrentFilters() {
  saveFilters({ category, technology, sortBy });
}

function debounce(callback, delay) {
  return (...args) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => callback(...args), delay);
  };
}

export function initProjects() {
  if (initialized) return;
  initialized = true;

  const saved = loadFilters();
  category = saved.category ?? category;
  technology = saved.technology ?? technology;
  sortBy = saved.sortBy ?? sortBy;

  categoryButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
    button.addEventListener("click", () => {
      category = button.dataset.category;
      categoryButtons.forEach((item) => item.classList.toggle("active", item === button));
      limit = 4;
      saveCurrentFilters();
      updateProjects();
    });
  });

  techSelect.value = technology;
  sortSelect.value = sortBy;

  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveCurrentFilters();
    updateProjects();
  });

  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveCurrentFilters();
    updateProjects();
  });

  showMoreButton.addEventListener("click", () => {
    limit += 4;
    updateProjects();
  });

  projectSearch.addEventListener("input", debounce(() => {
    limit = 4;
    updateProjects();
  }, 300));

  clearSearch.addEventListener("click", () => {
    projectSearch.value = "";
    limit = 4;
    updateProjects();
  });

  favoritesButton.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    favoritesButton.setAttribute("aria-pressed", String(onlyFavorites));
    favoritesButton.classList.toggle("active", onlyFavorites);
    favoritesButton.textContent = onlyFavorites ? "Показать все проекты" : "Избранное";
    updateProjects();
  });

  favoritesCount.textContent = favorites.length;
}

export function setProjects(data) {
  projects = Array.isArray(data) ? data : [];
  limit = 4;
  updateProjects();
}
