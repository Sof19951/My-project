
// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

  menuBtn.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";

});

// Close menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";

  });

});


// ==============================
// DARK / LIGHT MODE
// ==============================

const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {

  document.body.classList.toggle("dark", theme === "dark");

  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";

  localStorage.setItem("portfolioTheme", theme);

}

themeBtn.addEventListener("click", () => {

  const isDark = document.body.classList.contains("dark");

  setTheme(isDark ? "light" : "dark");

});

// Load saved theme

setTheme(localStorage.getItem("portfolioTheme") || "light");


// ==============================
// ARMENIAN / ENGLISH LANGUAGE
// ==============================

const languageBtn = document.getElementById("languageBtn");

let currentLanguage =
  localStorage.getItem("portfolioLanguage") || "hy";

function changeLanguage(language) {

  currentLanguage = language;

  document.documentElement.lang = language;

  // Change all text

  document.querySelectorAll("[data-hy][data-en]").forEach(element => {

    element.textContent = element.dataset[language];

  });

  // Change input placeholders

  document.querySelectorAll("[data-placeholder-hy]").forEach(element => {

    const placeholder =
      language === "hy"
        ? element.dataset.placeholderHy
        : element.dataset.placeholderEn;

    element.placeholder = placeholder;

  });

  languageBtn.textContent =
    language === "hy" ? "EN" : "ՀՅ";

  localStorage.setItem("portfolioLanguage", language);

}

// Language button

languageBtn.addEventListener("click", () => {

  changeLanguage(currentLanguage === "hy" ? "en" : "hy");

});

// Load saved language

changeLanguage(currentLanguage);


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");
const result = document.getElementById("result");

contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  if (!name) return;

  if (currentLanguage === "hy") {

    result.textContent =
      `Շնորհակալություն, ${name}։ Ձեր հաղորդագրությունը պատրաստ է։`;

  } else {

    result.textContent =
      `Thank you, ${name}! Your message is ready.`;

  }

  contactForm.reset();

});
