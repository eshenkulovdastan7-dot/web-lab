import { loadDraft, saveDraft, clearDraft } from "./storage.js";

function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Форма успешно отправлена!");
      else reject(new Error("Ошибка отправки формы!"));
    }, 1000);
  });
}

export function initForm() {
  const form = document.querySelector("#contact-form");
  const nameInput = document.querySelector("#contact-name");
  const emailInput = document.querySelector("#contact-email");
  const phoneInput = document.querySelector("#contact-phone");
  const serviceInput = document.querySelector("#service");
  const messageInput = document.querySelector("#contact-message");
  const consentInput = document.querySelector("#consent");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const phoneError = document.querySelector("#phone-error");
  const serviceError = document.querySelector("#service-error");
  const messageError = document.querySelector("#message-error");
  const consentError = document.querySelector("#consent-error");

  const messageCounter = document.querySelector("#message-counter");
  const status = document.querySelector("#form-status");
  const spinner = status.querySelector(".spinner");
  const statusText = document.querySelector("#status-text");
  const sendButton = document.querySelector("#send-btn");

  let sending = false;

  function validateName(value) {
    const name = value.trim();
    return name.length >= 2 && name.length <= 50 && /^[А-Яа-яЁёA-Za-z\s-]+$/.test(name);
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function validatePhone(value) {
    return /^\+996\d{9}$/.test(value.replace(/[\s()-]/g, ""));
  }

  function validateService(value) {
    return value !== "";
  }

  function validateMessage(value) {
    const message = value.trim();
    return message.length >= 10 && message.length <= 500;
  }

  function setFieldState(input, error, valid, message) {
    error.textContent = valid ? "" : message;
    input.classList.toggle("invalid", !valid);
  }

  function updateMessageCounter() {
    messageCounter.textContent = messageInput.value.length + " / 500";
  }

  function setState(type, message = "") {
    status.classList.remove("loading", "success", "error");
    status.classList.add(type);
    status.hidden = false;
    spinner.hidden = type !== "loading";
    statusText.textContent = message;
    sendButton.disabled = type === "loading";
  }

  function clearValidation() {
    [nameError, emailError, phoneError, serviceError, messageError, consentError]
      .forEach((element) => (element.textContent = ""));
    [nameInput, emailInput, phoneInput, serviceInput, messageInput, consentInput]
      .forEach((element) => element.classList.remove("invalid"));
  }

  nameInput.addEventListener("input", () => {
    setFieldState(nameInput, nameError, validateName(nameInput.value), "Введите корректное имя (2–50 символов)");
  });

  emailInput.addEventListener("input", () => {
    setFieldState(emailInput, emailError, validateEmail(emailInput.value), "Введите корректный Email");
  });

  phoneInput.addEventListener("input", () => {
    let value = phoneInput.value.replace(/\D/g, "");
    if (value.startsWith("996")) value = value.slice(3);
    value = value.slice(0, 9);
    let result = "+996";
    if (value.length > 0) result += " (" + value.slice(0, 3);
    if (value.length >= 3) result += ")";
    if (value.length > 3) result += " " + value.slice(3, 6);
    if (value.length > 6) result += "-" + value.slice(6, 9);
    phoneInput.value = result;
    setFieldState(phoneInput, phoneError, validatePhone(phoneInput.value), "Введите корректный номер");
  });

  serviceInput.addEventListener("change", () => {
    setFieldState(serviceInput, serviceError, validateService(serviceInput.value), "Выберите услугу");
  });

  messageInput.value = loadDraft();
  updateMessageCounter();

  messageInput.addEventListener("input", () => {
    updateMessageCounter();
    saveDraft(messageInput.value);
    setFieldState(messageInput, messageError, validateMessage(messageInput.value), "Сообщение должно содержать от 10 до 500 символов");
  });

  consentInput.addEventListener("change", () => {
    setFieldState(consentInput, consentError, consentInput.checked, "Необходимо дать согласие");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;

    let valid = true;
    const checks = [
      [nameInput, nameError, validateName(nameInput.value), "Введите корректное имя"],
      [emailInput, emailError, validateEmail(emailInput.value), "Введите корректный Email"],
      [phoneInput, phoneError, validatePhone(phoneInput.value), "Введите корректный номер"],
      [serviceInput, serviceError, validateService(serviceInput.value), "Выберите услугу"],
      [messageInput, messageError, validateMessage(messageInput.value), "Сообщение должно содержать от 10 до 500 символов"],
      [consentInput, consentError, consentInput.checked, "Необходимо дать согласие"],
    ];

    checks.forEach(([input, error, isValid, message]) => {
      setFieldState(input, error, isValid, message);
      if (!isValid) valid = false;
    });

    if (!valid) return;

    const data = Object.fromEntries(new FormData(form));
    console.log("Данные формы:", data);

    sending = true;
    sendButton.disabled = true;
    setState("loading", "Отправляем...");

    try {
      const result = await sendForm(Math.random() > 0.3);
      form.reset();
      clearValidation();
      updateMessageCounter();
      clearDraft();
      setState("success", result);
    } catch (error) {
      setState("error", error.message);
    } finally {
      sending = false;
      sendButton.disabled = false;
    }
  });
}
