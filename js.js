// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});


// ==============================
// STORAGE HELPERS (safe)
// ==============================

function getStored(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (e) {
    return fallback;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}


// ==============================
// DARK / LIGHT MODE
// ==============================

const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  setStored("portfolioTheme", theme);
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  setTheme(isDark ? "light" : "dark");
});

setTheme(getStored("portfolioTheme", "light"));


// ==============================
// ARMENIAN / ENGLISH
// ==============================

const languageBtn = document.getElementById("languageBtn");

let currentLanguage = getStored("portfolioLanguage", "hy");

function changeLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-hy][data-en]").forEach(element => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-placeholder-hy]").forEach(element => {
    element.placeholder =
      language === "hy"
        ? element.dataset.placeholderHy
        : element.dataset.placeholderEn;
  });

  languageBtn.textContent = language === "hy" ? "EN" : "ՀՅ";
  setStored("portfolioLanguage", language);
}

languageBtn.addEventListener("click", () => {
  changeLanguage(currentLanguage === "hy" ? "en" : "hy");
});

changeLanguage(currentLanguage);


// ==============================
// SKILL BARS ANIMATION
// ==============================

const skillBars = document.querySelectorAll(".skill-bar span[data-width]");

function fillBar(bar) {
  bar.style.width = bar.dataset.width + "%";
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fillBar(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach(bar => observer.observe(bar));
} else {
  skillBars.forEach(fillBar);
}


// ==============================
// PROJECT DETAILS
// ==============================

const projects = [
  {
    image: "web-marketing-480x480.webp",
    titleHy: "Անձնական կայք",
    titleEn: "Personal Website",
    descriptionHy: "Ժամանակակից անձնական կայք՝ գեղեցիկ դիզայնով և հարմարավետ կառուցվածքով։",
    descriptionEn: "A modern personal website with beautiful design and user-friendly layout.",
    technology: "HTML & CSS"
  },
  {
    image: "image.webp",
    titleHy: "Ժամանակակից վեբ էջ",
    titleEn: "Modern Web Page",
    descriptionHy: "Գեղեցիկ և հարմարավետ վեբ էջ՝ ինտերակտիվ հնարավորություններով։",
    descriptionEn: "A beautiful and user-friendly web page with interactive features.",
    technology: "HTML, CSS & JavaScript"
  },
  {
    image: "web-63cc086f.png",
    titleHy: "Ստեղծագործ նախագիծ",
    titleEn: "Creative Project",
    descriptionHy: "Ինքնատիպ և ստեղծագործական աշխատանք՝ ժամանակակից ձևավորմամբ։",
    descriptionEn: "An original creative project with modern styling.",
    technology: "Creative Design"
  }
];

const projectCards = document.querySelectorAll(".project-card");
const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTechnology = document.getElementById("modalTechnology");

function openProject(index) {
  const project = projects[index];
  if (!project) return;

  modalImage.src = project.image;
  modalImage.alt = currentLanguage === "hy" ? project.titleHy : project.titleEn;

  modalTitle.textContent =
    currentLanguage === "hy" ? project.titleHy : project.titleEn;

  modalDescription.textContent =
    currentLanguage === "hy" ? project.descriptionHy : project.descriptionEn;

  modalTechnology.textContent = project.technology;

  projectModal.classList.add("active");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

projectCards.forEach(card => {
  card.addEventListener("click", () => {
    openProject(Number(card.dataset.project));
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(Number(card.dataset.project));
    }
  });
});

modalClose.addEventListener("click", closeProject);

projectModal.addEventListener("click", event => {
  if (event.target === projectModal) closeProject();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeProject();
});


// ==============================
// CONTACT FORM (EmailJS)
// ==============================

// Փոխարինիր քո EmailJS տվյալներով (emailjs.com)
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

const contactForm = document.getElementById("contactForm");
const result = document.getElementById("result");
const sendBtn = document.getElementById("sendBtn");

function t(hy, en) {
  return currentLanguage === "hy" ? hy : en;
}

if (contactForm && typeof emailjs !== "undefined") {

  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

  contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
      result.textContent = t(
        "EmailJS-ի տվյալները դեռ լրացված չեն։",
        "EmailJS keys are not set yet."
      );
      return;
    }

    sendBtn.disabled = true;
    result.textContent = t("Հաղորդագրությունն ուղարկվում է...", "Sending message...");

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);

      result.textContent = t(
        "Շնորհակալություն։ Ձեր հաղորդագրությունը հաջողությամբ ուղարկվեց 💜",
        "Thank you! Your message was sent successfully 💜"
      );
      contactForm.reset();

    } catch (error) {
      console.error("EmailJS error:", error);
      result.textContent = t(
        "Չհաջողվեց ուղարկել հաղորդագրությունը։ Փորձեք կրկին։",
        "Message could not be sent. Please try again."
      );

    } finally {
      sendBtn.disabled = false;
    }
  });
}


// ==============================
// EXTRA POLISH (reveal, header, progress)
// ==============================

// Scroll progress bar
const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);

const siteHeader = document.querySelector("header");

function onScroll() {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;

  progressBar.style.width = height > 0 ? (scrollTop / height) * 100 + "%" : "0";
  siteHeader.classList.toggle("scrolled", scrollTop > 20);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal on scroll
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-image, .about-text, .education-container, " +
  ".skill-card, .project-card, .contact-card, .contact-form"
);

revealTargets.forEach((element, i) => {
  element.classList.add("reveal");
  element.style.transitionDelay = (i % 3) * 0.1 + "s";
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // delay-ը հանում ենք, որ hover-ը ուշացում չունենա
        setTimeout(() => { entry.target.style.transitionDelay = ""; }, 1000);

        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("visible"));
}


// ==============================
// COLOR PICKER
// ==============================

const accents = [
  { name: "rose",   color: "#ec4899" },
  { name: "teal",   color: "#14b8a6" },
  { name: "violet", color: "#8b5cf6" },
  { name: "blue",   color: "#3b82f6" },
  { name: "orange", color: "#f97316" },
  { name: "gold",   color: "#d4a017" }
];

const paletteWrap = document.createElement("div");
paletteWrap.className = "palette-wrap";

const paletteBtn = document.createElement("button");
paletteBtn.type = "button";
paletteBtn.className = "control-btn";
paletteBtn.textContent = "🎨";
paletteBtn.setAttribute("aria-label", "Colors");

const paletteMenu = document.createElement("div");
paletteMenu.className = "palette-menu";

function setAccent(name) {
  if (name === "rose") {
    document.body.removeAttribute("data-accent");
  } else {
    document.body.setAttribute("data-accent", name);
  }

  paletteMenu.querySelectorAll(".palette-dot").forEach(dot => {
    dot.classList.toggle("active", dot.dataset.accent === name);
  });

  setStored("portfolioAccent", name);
}

accents.forEach(accent => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "palette-dot";
  dot.dataset.accent = accent.name;
  dot.style.background = accent.color;
  dot.setAttribute("aria-label", accent.name);

  dot.addEventListener("click", () => setAccent(accent.name));
  paletteMenu.appendChild(dot);
});

paletteBtn.addEventListener("click", event => {
  event.stopPropagation();
  paletteMenu.classList.toggle("open");
});

document.addEventListener("click", event => {
  if (!paletteWrap.contains(event.target)) {
    paletteMenu.classList.remove("open");
  }
});

paletteWrap.appendChild(paletteBtn);
paletteWrap.appendChild(paletteMenu);

document.querySelector(".nav-actions").insertBefore(
  paletteWrap,
  document.getElementById("themeBtn")
);

setAccent(getStored("portfolioAccent", "rose"));