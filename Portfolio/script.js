// ===============================
// Mobile Navigation
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (nav.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
}

// Close menu after clicking a link

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {

    nav.classList.remove("active");

    const icon = menuBtn.querySelector("i");
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });
});

// ===============================
// Sticky Header Shadow
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

  if (window.scrollY > 30) {

    header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
    header.style.background = "rgba(8,11,22,.92)";

  } else {

    header.style.boxShadow = "none";
    header.style.background = "rgba(8,11,22,.75)";

  }

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const top = section.offsetTop - 150;
    const height = section.offsetHeight;

    if (window.scrollY >= top) {
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }

  });

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});

// ===============================
// Back To Top
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {

    topBtn.style.display = "flex";

  } else {

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({

    top: 0,
    behavior: "smooth"

  });

});

// Hide initially

topBtn.style.display = "none";

// ===============================
// Typing Animation
// ===============================

const heroRole = document.querySelector(".hero h2");

const roles = [

  "Frontend Web Developer",
  "UI Designer",
  "JavaScript Developer",
  "Creative Coder"

];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  if (!heroRole) return;

  const currentRole = roles[roleIndex];

  if (!deleting) {

    heroRole.textContent = currentRole.substring(0, charIndex++);

    if (charIndex > currentRole.length) {

      deleting = true;

      setTimeout(typeEffect, 1200);

      return;

    }

  } else {

    heroRole.textContent = currentRole.substring(0, charIndex--);

    if (charIndex < 0) {

      deleting = false;

      roleIndex++;

      if (roleIndex >= roles.length) {

        roleIndex = 0;

      }

    }

  }

  setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();

// ===============================
// Scroll Reveal
// ===============================

const revealItems = document.querySelectorAll(

  ".section-title,.about-grid,.skill-card,.project-card,.contact-wrapper"

);

function revealOnScroll() {

  const trigger = window.innerHeight * 0.85;

  revealItems.forEach(item => {

    const top = item.getBoundingClientRect().top;

    if (top < trigger) {

      item.style.opacity = "1";
      item.style.transform = "translateY(0)";

    }

  });

}

revealItems.forEach(item => {

  item.style.opacity = "0";
  item.style.transform = "translateY(60px)";
  item.style.transition = ".8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ===============================
// Contact Form Validation
// ===============================

const form = document.querySelector(".contact-form");

if (form) {

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {

      if (input.value.trim() === "") {

        valid = false;

        input.style.border = "2px solid #ff4d4d";

      } else {

        input.style.border = "2px solid #28c76f";

      }

    });

    if (valid) {

      alert("Thank you! Your message has been submitted.");

      form.reset();

      inputs.forEach(input => {

        input.style.border = "none";

      });

    }

  });

}

// ===============================
// Footer Year
// ===============================

const copyright = document.querySelector(".copyright");

if (copyright) {

  copyright.innerHTML =
    `© ${new Date().getFullYear()} Shivam Kumar. All Rights Reserved.`;

}