import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

const statusElements = [
  document.querySelector("#projects-status"),
  document.querySelector("#services-status"),
  document.querySelector("#reviews-status"),
];
const retryButton = document.querySelector("#content-retry");
let loading = false;

function showState(state, message = "") {
  statusElements.forEach((element) => {
    element.hidden = state === "success";
    element.textContent = message || (state === "loading" ? "Загрузка..." : "");
    element.dataset.state = state;
  });

  document.querySelector("#projects-list").hidden = state !== "success";
  document.querySelector("#empty-state").hidden = state !== "success";
  document.querySelector("#services-list").hidden = state !== "success";
  document.querySelector("#review-card").hidden = state !== "success";
  document.querySelector(".review-controls").hidden = state !== "success";
  retryButton.hidden = state !== "error";
}

function renderContent(data) {
  showState("success");
  const [projects, services, reviews] = data;
  setProjects(projects);
  setServices(services);
  setReviews(reviews);

  const values = [
    [projects, document.querySelector("#projects-status")],
    [services, document.querySelector("#services-status")],
    [reviews, document.querySelector("#reviews-status")],
  ];

  values.forEach(([items, status]) => {
    if (items.length === 0) {
      status.hidden = false;
      status.textContent = "Пока нет данных.";
      status.dataset.state = "empty";
      if (status.id === "projects-status") document.querySelector("#projects-list").hidden = true;
      if (status.id === "services-status") document.querySelector("#services-list").hidden = true;
      if (status.id === "reviews-status") {
        document.querySelector("#review-card").hidden = true;
        document.querySelector(".review-controls").hidden = true;
      }
    } else {
      status.hidden = true;
      status.textContent = "";
      status.dataset.state = "success";
    }
  });
}

async function loadContent() {
  return Promise.all([
    loadJSON("projects.json"),
    loadJSON("services.json"),
    loadJSON("reviews.json"),
  ]);
}

export async function reload() {
  if (loading) return;
  loading = true;
  retryButton.disabled = true;
  showState("loading");

  try {
    const data = await loadContent();
    renderContent(data);
  } catch (error) {
    document.querySelector("#projects-list").replaceChildren();
    document.querySelector("#services-list").replaceChildren();
    showState("error", "Не удалось загрузить данные: " + error.message);
  } finally {
    loading = false;
    retryButton.disabled = false;
  }
}

retryButton.addEventListener("click", reload);
