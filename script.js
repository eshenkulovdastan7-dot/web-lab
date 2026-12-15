const developer = {
  name: "Дастан",
  position: "Студент",
  age: 18,
  projectCount: 7,
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  monthsLearning: 3,
  isAvailable: true,

  contacts: {
    email: "eshenkulovdastan7@gmail.com",
    phone: "+996 222 991 771",
    city: "Бишкек",
  },
  services: [
    {
      icon: "◈",
      title: "Создание сайтов",
      description: "Современные одностраничные сайты с понятной структурой.",
    },
    {
      icon: "▦",
      title: "Адаптивная вёрстка",
      description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
    },
    {
      icon: "⌘",
      title: "Интерактивность",
      description:
        "Кнопки, формы и динамические элементы — скоро на JavaScript.",
    },
  ],
};
console.log(developer.name);
console.log(developer.position);

console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);
console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

developer.position = "JavaScript Developer";
developer.projectCount = developer.projectCount + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log(developer.position);
console.log(developer.projectCount);
console.log(developer["monthsLearning"]);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status);
console.log(developer.contacts["telegram"]);

console.log("name" in developer);
console.log("position" in developer);
console.log("age" in developer);
console.log("email" in developer.contacts);
console.log("projectCount" in developer);
console.log("portfolioUrl" in developer);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer);
console.log("telegram" in developer.contacts);

console.log(developer.middleName === undefined);
console.log(developer.contacts.telegram === null);

developer.tempNote = "Временная заметка";
console.log("tempNote" in developer);

delete developer.tempNote;
console.log("tempNote" in developer);
console.log(developer.tempNote);

document.querySelector("#developer-name").textContent =
  "Привет! Я " + developer.name + "👋";

document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent =
  "Город:" + developer.contacts.city;
document.querySelector("#developer-email").textContent =
  "Email:" + developer.contacts.email;

document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent =
  developer.monthsLearning;

if (developer.isAvailable === true) {
  document.querySelector("#developer-availability").textContent =
    "Открыт к новым проектом";
} else {
  document.querySelector("#developer-availability").textContent =
    "Сейчас не принимаю проекты";
}

//Лаб 9
console.log(developer.skills);
console.log(developer.skills.length);
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

let oldSkills = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Старое значение:", oldSkills);
console.log("Новое значение:", developer.skills[2]);
developer.skills[2] = "JavaScript";

document.querySelector("#stat-skills").textContent = developer.skills.length;

developer.skills.push("React");
console.log("Новая длина массива:", developer.skills.length);
console.log("Добавленный навык :", developer.skills[5]);
document.querySelector("#stat-skills").textContent = developer.skills.length;

let removedSkills = developer.skills.pop();
console.log("Удаленный навык:", removedSkills);
document.querySelector("#stat-skills").textContent = developer.skills.length;

for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}
let i = 0;
while (i < developer.skills.length) {
  console.log(developer.skills[i]);
  i++;
}

for (let skill of developer.skills) {
  console.log(skill);
}

const skillsList = document.querySelector(".pill-row");
for (let i = 0; i < developer.skills.length; i++) {
  const span = document.createElement("span");
  span.textContent = developer.skills[i];
  span.classList.add("skill");
  skillsList.appendChild(span);
}

console.log(developer.services[0].title);
console.log(developer.services.length);

const servicesContainer = document.querySelector("#services-list");
developer.services.push({
  icon: "⚙",

  title: "Веб-приложения",

  description: "Разработка интерактивных веб-приложений.",
});
for (let i = 0; i < developer.services.length; i++) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = developer.services[i].icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(i + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = developer.services[i].title;

  const description = document.createElement("span");
  description.textContent = developer.services[i].description;
  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  servicesContainer.appendChild(card);
}
//Лаб 10

function sayHelo() {
  console.log("Привет,Growing Landing");
}
sayHelo();
sayHelo();

function greet(name) {
  console.log(`Привет ${name}!`);
}

greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
  const total = price * quantity;
  console.log(`Итого: ${total} сом`);
}
calculateTotal(500, 3);

function calculateDiscount(price, percent) {
  const discount = (price * percent) / 100;
  return price - discount;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

function printNamber() {
  console.log(10);
}

function returnNamber() {
  return 10;
}
const a = printNamber();
const b = returnNamber();
console.log(a);
console.log(b);

function getDeveloperInfo() {
  const info = `Разработчик: ${developer.name}`;
  return info;
}
console.log(getDeveloperInfo());
//console.log(info);

const getProjectCount = function () {
  return developer.projectCount;
};
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());

function first() {
  return "JavaScript";
}

const second = function () {
  return "JavaScript";
};

const thrid = () => "JavaScript";
console.log(first());
console.log(second());
console.log(thrid());

function showSkills(skills) {
  for (let i = 0; i < developer.skills.length; i++) {
    console.log(skills[i]);
  }
}

showSkills(developer.skills);

function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("pill-row");
  span.textContent = "skill";

  return span;
}
function renderSkills(skills) {
  const container = document.querySelector("#services-list");

  container.replaceChildren();

  for (let i = 0; i < skills.length; i++) {
    const tag = createSkillTag(skills[i]);
    container.appendChild(tag);
  }
}

renderSkills(developer.skills);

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

  button.dataset.service = service.title;

  button.addEventListener("click", function () {
    const serviceInput = document.querySelector("#service");
    const contactForm = document.querySelector("#contact-form");
    const nameInput = document.querySelector("#contact-name");

    serviceInput.value = button.dataset.service;

    contactForm.scrollIntoView();

    nameInput.focus();
  });

  article.appendChild(icon);
  article.appendChild(number);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(arrow);
  article.appendChild(button);
  return article;
}

function renderServices(services) {
  const container = document.querySelector("#services-list");

  container.replaceChildren();

  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);

    container.appendChild(card);
  }
}

if (developer.services.length === 3) {
  developer.services.push({
    icon: "⚙",

    title: "Веб-приложения",

    description: "Разработка интерактивных веб-приложений.",
  });
}
developer.services[0].title = "Обновлённая услуга";

renderSkills(developer.skills);
renderServices(developer.services);

//лаб 11

const Theme = document.querySelector(".theme-toggle");

console.log(Theme);

Theme.addEventListener("click", (event) => {
  console.log(event.type);
  console.log(event.target);

  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    Theme.textContent = "☀";
    Theme.setAttribute("aria-label", "Включить светлую тему");
    Theme.setAttribute("aria-pressed", "true");
  } else {
    Theme.textContent = "☾";
    Theme.setAttribute("aria-label", "Включить тёмную тему");
    Theme.setAttribute("aria-pressed", "false");
  }
});

const questions = document.querySelectorAll(".faq-question");

console.log(questions);
console.log("Количество вопросов:", questions.length);

for (const button of questions) {
  button.addEventListener("click", () => {
    console.log("Клик по вопросу:", button.textContent.trim());

    const currentItem = button.closest(".faq-item");
    const isOpen = currentItem.classList.contains("active");

    for (const item of document.querySelectorAll(".faq-item")) {
      if (item !== currentItem) {
        item.classList.remove("active");

        const otherButton = item.querySelector(".faq-question");
        otherButton.setAttribute("aria-expanded", "false");
        otherButton.querySelector(".icon").textContent = "+";
      }
    }

    if (isOpen) {
      currentItem.classList.remove("active");
      button.setAttribute("aria-expanded", "false");
      button.querySelector(".icon").textContent = "+";
    } else {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector(".icon").textContent = "−";
    }
  });
}

const reviews = [
  {
    text: "Отличный сайт! Всё понятно и удобно.",
    author: "Алина М.",
    rating: 5,
  },
  {
    text: "Мне понравился дизайн и простота использования.",
    author: "Данияр К.",
    rating: 4,
  },
  {
    text: "Хороший проект для изучения веб-разработки.",
    author: "Азамат Т.",
    rating: 5,
  },
];

let currentIndex = 0;
console.log(reviews[currentIndex]);

function renderSlide() {
  const review = reviews[currentIndex];

  document.querySelector("#review-text").textContent = review.text;

  document.querySelector("#review-author").textContent = review.author;

  document.querySelector(".review-stars").textContent =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

  document.querySelector("#review-counter").textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    reviews.length.toString().padStart(2, "0");
}

renderSlide();
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;

  renderSlide();
}
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;

  renderSlide();
}
const nextButton = document.querySelector("#next-review");
const prevButton = document.querySelector("#prev-review");

nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevSlide);

// Лаб 12

const projects = [
  {
    id: 1,
    title: "Travel Landing",
    description: "Сайт туристического агентства с описанием путешествий.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "img/Travel.Landing.jpg",
  },
  {
    id: 2,
    title: "Fitness Landing",
    description: "Сайт спортивного клуба с информацией об услугах.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "img/Fitness Landing.jpg",
  },
  {
    id: 3,
    title: "Restaurant Landing",
    description: "Сайт ресторана с меню и контактной информацией.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "img/Restaurant Landing.jpg",
  },
  {
    id: 4,
    title: "Portfolio Landing",
    description: "Персональный сайт-портфолио разработчика.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2026,
    image: "img/portfolio.jpg",
  },
  {
    id: 5,
    title: "Tech Store",
    description: "Интернет-магазин электроники и гаджетов.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image: "img/Tech Store.jpg",
  },
  {
    id: 6,
    title: "Clothing Shop",
    description: "Интернет-магазин одежды и аксессуаров.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "img/clothing.jpg",
  },
  {
    id: 7,
    title: "Book Store",
    description: "Магазин книг с каталогом и поиском.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 5,
    year: 2024,
    image: "img/books.jpg",
  },
  {
    id: 8,
    title: "Furniture Shop",
    description: "Магазин мебели с каталогом товаров.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 3,
    year: 2026,
    image: "img/furniture.jpg",
  },
  {
    id: 9,
    title: "Task Manager",
    description: "Приложение для управления повседневными задачами.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "img/tasks.jpg",
  },
  {
    id: 10,
    title: "Weather App",
    description: "Приложение для просмотра погоды.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "img/weather.jpg",
  },
  {
    id: 11,
    title: "Calculator App",
    description: "Калькулятор для выполнения математических операций.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2024,
    image: "img/calculator.jpg",
  },
  {
    id: 12,
    title: "Notes App",
    description: "Приложение для создания и хранения заметок.",
    category: "app",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2026,
    image: "img/notes.jpg",
  },
];

console.log("Количество проектов:", projects.length);

const projectsList = document.querySelector("#projects-list");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const categoryButtons = document.querySelectorAll(".filter-button");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const projectSearch = document.getElementById("project-search");
const clearSearch = document.getElementById("clear-search");

const projectTitles = projects.map((project) => project.title);

console.log("Названия проектов:", projectTitles);
console.log("Количество совпадает:", projectTitles.length === projects.length);

const foundProject = projects.find((project) => project.id === 5);
console.log("Найден проект:", foundProject);

const missingProject = projects.find((project) => project.id === 999);
console.log("Проект с ID 999:", missingProject);

const hasReact = projects.some((project) =>
  project.technologies.includes("React"),
);
console.log("Проект с React:", hasReact);

const hasAngular = projects.some((project) =>
  project.technologies.includes("Angular"),
);
console.log("Проект с Angular:", hasAngular);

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

  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = technology;
    tags.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.classList.add("portfolio-card-meta");

  const rating = document.createElement("span");
  rating.textContent = "★ " + project.rating;

  const year = document.createElement("span");
  year.textContent = project.year;

  meta.appendChild(rating);
  meta.appendChild(year);

  article.appendChild(img);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(tags);
  article.appendChild(meta);

  return article;
}

function renderProjects(projects, limit = 4) {
  projectsList.textContent = "";

  projects.slice(0, limit).forEach((project) => {
    const card = createProjectCard(project);
    projectsList.appendChild(card);
  });
}

function filterProjects(projects, category = "all") {
  if (category === "all") {
    return projects;
  }

  return projects.filter((project) => {
    return project.category === category;
  });
}

function filterByTechnology(projects, technology = "all") {
  if (technology === "all") {
    return projects;
  }

  return projects.filter((project) => {
    return project.technologies.includes(technology);
  });
}

function sortProjects(projects, sortBy = "default") {
  const sortedProjects = [...projects];

  if (sortBy === "title-asc") {
    sortedProjects.sort((a, b) => {
      return a.title.localeCompare(b.title);
    });
  } else if (sortBy === "title-desc") {
    sortedProjects.sort((a, b) => {
      return b.title.localeCompare(a.title);
    });
  } else if (sortBy === "rating") {
    sortedProjects.sort((a, b) => {
      return b.rating - a.rating;
    });
  } else if (sortBy === "year") {
    sortedProjects.sort((a, b) => {
      return b.year - a.year;
    });
  }

  return sortedProjects;
}

let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

function updateCounter(count) {
  const displayed = Math.min(count, limit);

  countElement.textContent = `Найдено: ${count} из ${projects.length}. Показано: ${displayed}`;
}

function showMore() {
  limit += 4;
  updateProjects();
}

function updateEmptyState(projects) {
  emptyState.classList.toggle("hidden", projects.length !== 0);

  showMoreButton.classList.toggle("hidden", limit >= projects.length);
}

function updateProjects() {
  const searchText = projectSearch.value.trim();

  let filteredProjects = searchProjects(projects, searchText);

  filteredProjects = filterProjects(filteredProjects, category);

  filteredProjects = filterByTechnology(filteredProjects, technology);

  filteredProjects = sortProjects(filteredProjects, sortBy);

  renderProjects(filteredProjects, limit);

  updateCounter(filteredProjects.length);

  updateEmptyState(filteredProjects);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    category = button.dataset.category;

    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;

  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;

  limit = 4;
  updateProjects();
});

showMoreButton.addEventListener("click", showMore);

updateProjects();

projectSearch.addEventListener("input", function () {
  limit = 4;
  updateProjects();
});

clearSearch.addEventListener("click", function () {
  projectSearch.value = "";
  limit = 4;
  updateProjects();
});

updateProjects();

//Лаб 13

function searchProjects(projects, query = "") {
  const searchText = query.toLowerCase();

  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(searchText),
      ),
  );
}

console.log(searchProjects(projects, ""));
console.log(searchProjects(projects, "xyz123"));

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  if (!validateName(nameInput.value)) {
    isValid = false;
    nameError.textContent = "Введите корректное имя";
    nameInput.classList.add("invalid");
  }

  if (!validateEmail(emailInput.value)) {
    isValid = false;
    emailError.textContent = "Введите корректный Email";
    emailInput.classList.add("invalid");
  }

  if (!validatePhone(phoneInput.value)) {
    isValid = false;
    phoneError.textContent = "Введите корректный номер";
    phoneInput.classList.add("invalid");
  }

  if (!validateService(serviceInput.value)) {
    isValid = false;
    serviceError.textContent = "Выберите услугу";
    serviceInput.classList.add("invalid");
  }

  if (!validateMessage(messageInput.value)) {
    isValid = false;
    messageError.textContent =
      "Сообщение должно содержать от 10 до 500 символов";
    messageInput.classList.add("invalid");
  }

  if (!consentInput.checked) {
    isValid = false;
    consentError.textContent = "Необходимо дать согласие";
    consentInput.classList.add("invalid");
  }

  if (isValid) {
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    console.log(data);
  }
});

function validateName(name) {
  const value = name.trim();

  const nameRe = /^[А-Яа-яA-Za-z\s-]+$/;

  return value.length >= 2 && value.length <= 50 && nameRe.test(value);
}

const nameInput = document.getElementById("contact-name");
const nameError = document.getElementById("name-error");

nameInput.addEventListener("input", function () {
  if (validateName(nameInput.value)) {
    nameError.textContent = "";
    nameInput.classList.remove("invalid");
  } else {
    nameError.textContent = "Введите корректное имя (2–50 символов)";
    nameInput.classList.add("invalid");
  }
});

function validateEmail(email) {
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRe.test(email.trim());
}

const emailInput = document.getElementById("contact-email");
const emailError = document.getElementById("email-error");

emailInput.addEventListener("input", function () {
  if (validateEmail(emailInput.value)) {
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
  } else {
    emailError.textContent = "Введите корректный Email";
    emailInput.classList.add("invalid");
  }
});

function validatePhone(phone) {
  const cleanPhone = phone.replace(/[\s()-]/g, "");

  const phoneRe = /^\+996\d{9}$/;

  return phoneRe.test(cleanPhone);
}
const phoneInput = document.getElementById("contact-phone");
const phoneError = document.getElementById("phone-error");

phoneInput.addEventListener("input", function () {
  let value = phoneInput.value.replace(/\D/g, "");

  if (value.startsWith("996")) {
    value = value.slice(3);
  }

  value = value.slice(0, 9);

  let result = "+996";

  if (value.length > 0) {
    result += " (" + value.slice(0, 3);
  }
  if (value.length >= 3) {
    result += ")";
  }
  if (value.length > 3) {
    result += " " + value.slice(3, 6);
  }
  if (value.length > 6) {
    result += "-" + value.slice(6, 9);
  }
  phoneInput.value = result;

  if (validatePhone(phoneInput.value)) {
    phoneError.textContent = "";
    phoneInput.classList.remove("invalid");
  } else {
    phoneError.textContent = "Введите корректный номер";
    phoneInput.classList.add("invalid");
  }
});

const serviceInput = document.getElementById("service");
const serviceError = document.getElementById("service-error");

const messageInput = document.getElementById("contact-message");
const messageError = document.getElementById("message-error");

const consentInput = document.getElementById("consent");
const consentError = document.getElementById("consent-error");

function validateService(service) {
  return service !== "";
}

serviceInput.addEventListener("change", function () {
  if (validateService(serviceInput.value)) {
    serviceError.textContent = "";
    serviceInput.classList.remove("invalid");
  } else {
    serviceError.textContent = "Выберите услугу";
    serviceInput.classList.add("invalid");
  }
});

function validateMessage(message) {
  const value = message.trim();

  return value.length >= 10 && value.length <= 500;
}

messageInput.addEventListener("input", function () {
  messageCounter.textContent = messageInput.value.length + " / 500";
  if (validateMessage(messageInput.value)) {
    messageError.textContent = "";
    messageInput.classList.remove("invalid");
  } else {
    messageError.textContent =
      "Сообщение должно содержать от 10 до 500 символов";
    messageInput.classList.add("invalid");
  }
});

const messageCounter = document.getElementById("message-counter");

consentInput.addEventListener("change", function () {
  if (consentInput.checked) {
    consentError.textContent = "";
    consentInput.classList.remove("invalid");
  } else {
    consentError.textContent = "Необходимо дать согласие";
    consentInput.classList.add("invalid");
  }
});
