/* =========================
   NAVBAR TOGGLE (MOBILE)
========================= */
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

/* =========================
   ACTIVE LINK ON SCROLL
========================= */
const navItems = document.querySelectorAll(".nav-links a");
const allSections = document.querySelectorAll("section, header");

window.addEventListener("scroll", () => {
  let current = "";

  allSections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* =========================
   PAGE LOAD FLAG
========================= */
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

/* =========================
   HERO LOAD ANIMATION
========================= */
const heroText = document.querySelector(".hero-text");
const heroPhoto = document.querySelector(".hero-photo");

if (heroText && heroPhoto) {
  heroText.style.opacity = 0;
  heroText.style.transform = "translateY(30px)";

  heroPhoto.style.opacity = 0;
  heroPhoto.style.transform = "scale(0.9)";

  setTimeout(() => {
    heroText.style.transition = "all 0.8s ease";
    heroText.style.opacity = 1;
    heroText.style.transform = "translateY(0)";
  }, 200);

  setTimeout(() => {
    heroPhoto.style.transition = "all 0.8s ease";
    heroPhoto.style.opacity = 1;
    heroPhoto.style.transform = "scale(1)";
  }, 400);
}

/* =========================
   SCROLL REVEAL (SECTIONS)
========================= */
const contentSections = document.querySelectorAll("section");

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

contentSections.forEach(section => {
  section.classList.add("hidden");
  revealOnScroll.observe(section);
});

/* =========================
   SKILL BAR ANIMATION
========================= */
const skillBars = document.querySelectorAll(".progress span");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width =
          bar.classList.contains("java") ? "80%" :
          bar.classList.contains("c") ? "60%" :
          bar.classList.contains("cpp") ? "65%" :
          bar.classList.contains("js") ? "60%" :
          "50%";
      }
    });
  },
  { threshold: 0.4 }
);

skillBars.forEach(bar => {
  bar.style.width = "0";
  bar.style.transition = "width 1.2s ease";
  skillObserver.observe(bar);
});
