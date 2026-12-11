// Jowel Luzano Portfolio - interactive features

const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const navItems = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const businessDialog = document.getElementById("businessDialog");

// Set footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Light / dark mode. The selected theme is remembered in this browser.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") body.classList.add("dark-mode");
updateThemeButton();

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const theme = body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("portfolio-theme", theme);
  updateThemeButton();
});

function updateThemeButton() {
  const isDark = body.classList.contains("dark-mode");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
}

// Mobile navigation menu.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

function closeMobileMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

navItems.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Highlight the navigation item for the section currently in view.
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const currentId = entry.target.id;
    navItems.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  });
}, {
  root: null,
  rootMargin: "-30% 0px -55% 0px",
  threshold: 0
});

sections.forEach((section) => sectionObserver.observe(section));

// Business card modal.
document.getElementById("businessButton").addEventListener("click", () => {
  businessDialog.showModal();
});
document.getElementById("closeBusiness").addEventListener("click", () => {
  businessDialog.close();
});
businessDialog.addEventListener("click", (event) => {
  if (event.target === businessDialog) businessDialog.close();
});

// Business card PNG download is handled by the download link in index.html.

// Front-end form validation and confirmation. This demo does not send/store messages.
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const visitorName = document.getElementById("contactName").value.trim();
  alert(`Thank you for contacting me${visitorName ? ", " + visitorName : ""}!`);
  form.reset();
});


const profileTrigger = document.getElementById("profileTrigger");
const profileDropdown = document.getElementById("profileDropdown");

profileTrigger.addEventListener("click", function (event) {
    event.stopPropagation();

    const isOpen = profileDropdown.classList.toggle("show");

    profileTrigger.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", function (event) {
    if (!event.target.closest(".profile-menu")) {
        profileDropdown.classList.remove("show");
        profileTrigger.setAttribute("aria-expanded", "false");
    }
});

// PROJECT IMAGE POPUP
const projectLightbox = document.getElementById("projectLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeProjectLightbox = document.getElementById("closeProjectLightbox");

document.querySelectorAll(".project-card img").forEach((image) => {

    function openImagePreview() {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || "Project image";
        projectLightbox.showModal();
    }

    image.addEventListener("click", openImagePreview);

    image.style.cursor = "zoom-in";
});

closeProjectLightbox.addEventListener("click", () => {
    projectLightbox.close();
});

projectLightbox.addEventListener("click", (event) => {
    if (event.target === projectLightbox) {
        projectLightbox.close();
    }
});