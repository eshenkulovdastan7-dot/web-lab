let services = [];
let initialized = false;

function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "→";

  const button = document.createElement("button");
  button.textContent = "Заказать";
  button.classList.add("button", "button-primary");
  button.type = "button";
  button.dataset.service = service.title;
  button.addEventListener("click", () => {
    const serviceInput = document.querySelector("#service");
    serviceInput.value = button.dataset.service;
    document.querySelector("#contact-form").scrollIntoView();
    document.querySelector("#contact-name").focus();
  });

  article.append(icon, number, title, description, arrow, button);
  return article;
}

export function initServices() {
  if (initialized) return;
  initialized = true;
}

export function setServices(data) {
  services = Array.isArray(data) ? data : [];
  const container = document.querySelector("#services-list");
  container.replaceChildren();

  services.forEach((service, index) => {
    container.appendChild(createServiceCard(service, index));
  });

  const select = document.querySelector("#service");
  const selectedValue = select.value;
  select.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Выберите услугу";
  select.appendChild(placeholder);

  services.forEach((service) => {
    const option = document.createElement("option");
    option.value = service.title;
    option.textContent = service.title;
    select.appendChild(option);
  });
  select.value = services.some((service) => service.title === selectedValue) ? selectedValue : "";
}
