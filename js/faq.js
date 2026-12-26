export function initFAQ() {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((button) => {
    button.addEventListener("click", () => {
      const currentItem = button.closest(".faq-item");
      const isOpen = currentItem.classList.contains("active");

      document.querySelectorAll(".faq-item").forEach((item) => {
        if (item !== currentItem) {
          item.classList.remove("active");
          const otherButton = item.querySelector(".faq-question");
          otherButton.setAttribute("aria-expanded", "false");
          otherButton.querySelector(".icon").textContent = "+";
        }
      });

      currentItem.classList.toggle("active", !isOpen);
      button.setAttribute("aria-expanded", String(!isOpen));
      button.querySelector(".icon").textContent = isOpen ? "+" : "−";
    });
  });
}
