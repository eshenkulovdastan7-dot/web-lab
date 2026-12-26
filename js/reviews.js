let reviews = [];
let currentIndex = 0;
let intervalId = null;
let initialized = false;

function renderSlide() {
  if (reviews.length === 0) return;
  const review = reviews[currentIndex];
  document.querySelector("#review-text").textContent = review.text;
  document.querySelector("#review-author").textContent = review.author;
  document.querySelector(".review-stars").textContent =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  document.querySelector("#review-counter").textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " +
    String(reviews.length).padStart(2, "0");
}

function nextSlide() {
  if (reviews.length === 0) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  if (reviews.length === 0) return;
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

export function initReviews() {
  if (initialized) return;
  initialized = true;
  document.querySelector("#next-review").addEventListener("click", nextSlide);
  document.querySelector("#prev-review").addEventListener("click", prevSlide);
  const slider = document.querySelector("#reviews");
  slider.addEventListener("mouseenter", stopSlider);
  slider.addEventListener("mouseleave", startSlider);
}

export function setReviews(data) {
  reviews = Array.isArray(data) ? data : [];
  currentIndex = 0;
  if (reviews.length === 0) {
    stopSlider();
    document.querySelector("#review-text").textContent = "Пока нет отзывов.";
    document.querySelector("#review-author").textContent = "";
    document.querySelector(".review-stars").textContent = "";
    document.querySelector("#review-counter").textContent = "00 / 00";
    return;
  }
  renderSlide();
  startSlider();
}

function startSlider() {
  if (reviews.length === 0 || intervalId !== null) return;
  intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
