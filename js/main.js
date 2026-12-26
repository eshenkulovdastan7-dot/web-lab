import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProjects } from "./projects.js";
import { initServices } from "./services.js";
import { initReviews } from "./reviews.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";
import { countVisit } from "./storage.js";

const developer = {
  name: "Дастан",
  position: "JavaScript Developer",
  projectCount: 8,
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  monthsLearning: 5,
  isAvailable: true,
  contacts: {
    email: "eshenkulovdastan7@gmail.com",
    phone: "+996 222 991 771",
    city: "Бишкек",
  },
};

function initProfile() {
  document.querySelector("#developer-name").textContent =
    "Привет! Я " + developer.name + "👋";
  document.querySelector("#developer-position").textContent = developer.position;
  document.querySelector("#developer-city").textContent = "Город:" + developer.contacts.city;
  document.querySelector("#developer-email").textContent = "Email:" + developer.contacts.email;
  document.querySelector("#stat-projects").textContent = developer.projectCount;
  document.querySelector("#stat-experience").textContent = developer.monthsLearning;
  document.querySelector("#stat-skills").textContent = developer.skills.length;
  document.querySelector("#developer-availability").textContent =
    developer.isAvailable ? "Открыт к новым проектом" : "Сейчас не принимаю проекты";

  const skillsList = document.querySelector(".pill-row");
  skillsList.replaceChildren();
  developer.skills.forEach((skill) => {
    const span = document.createElement("span");
    span.textContent = skill;
    span.classList.add("skill");
    skillsList.appendChild(span);
  });
}

async function init() {
  initProfile();
  initTheme();
  initFAQ();
  initForm();
  initProjects();
  initServices();
  initReviews();

  document.querySelector("#visits-count").textContent = countVisit();

  await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
