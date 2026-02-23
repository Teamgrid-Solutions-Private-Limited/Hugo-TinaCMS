// script.js
document.addEventListener("DOMContentLoaded", function () {
  window.applyScheme = function (scheme) {
    if (scheme === "light") {
      document.documentElement.classList.remove("dark");
      document
        .querySelectorAll(".dark-icon")
        .forEach((el) => el.classList.remove("hidden"));
      document
        .querySelectorAll(".light-icon")
        .forEach((el) => el.classList.add("hidden"));
      localStorage.scheme = "light";
    } else {
      document.documentElement.classList.add("dark");
      document
        .querySelectorAll(".dark-icon")
        .forEach((el) => el.classList.add("hidden"));
      document
        .querySelectorAll(".light-icon")
        .forEach((el) => el.classList.remove("hidden"));
      localStorage.scheme = "dark";
    }
  };
  window.toggleScheme = function () {
    if (document.documentElement.classList.contains("dark")) {
      applyScheme("light");
    } else {
      applyScheme("dark");
    }
  };
  window.initScheme = function () {
    if (
      localStorage.scheme === "dark" ||
      (!("scheme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      applyScheme("dark");
    } else {
      applyScheme("light");
    }
  };

  try {
    initScheme();
  } catch (_) {}
  document
    .getElementById("toggleThemeBtn")
    .addEventListener("click", toggleScheme);

  function makeHeaderTranslucentOnScroll() {
    const header = document.querySelector(".sticky-header-init");
    if (header) {
      const distanceFromTop = window.scrollY;
      distanceFromTop > 0
        ? header.classList.add("is-active")
        : header.classList.remove("is-active");
    }
  }
  makeHeaderTranslucentOnScroll();
  window.addEventListener("scroll", makeHeaderTranslucentOnScroll);
});

document.addEventListener("DOMContentLoaded", () => {
  const faqButtons = document.querySelectorAll(".faq-btn");

  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const svg = btn.querySelector("svg");

      // Close all other accordions
      document.querySelectorAll(".faq-content").forEach((c) => {
        if (c !== content) {
          c.style.maxHeight = null;
          c.previousElementSibling
            .querySelector("svg")
            .classList.remove("rotate-180");
        }
      });

      // Toggle current accordion
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        svg.classList.remove("rotate-180");
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
        svg.classList.add("rotate-180");
      }
    });
  });
});
