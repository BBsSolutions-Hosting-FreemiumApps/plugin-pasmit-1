(function () {
  "use strict";

  const timeline = document.getElementById("timeline");
  const items = Array.from(timeline.querySelectorAll(".ctl-item"));
  const years = Array.from(timeline.querySelectorAll(".ctl-year"));
  const filterButtons = Array.from(document.querySelectorAll(".ctl-filter"));

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function revealOnScroll() {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  function applyFilter(category) {
    items.forEach((item) => {
      const matches = category === "all" || item.dataset.category === category;
      item.classList.toggle("is-hidden", !matches);
      if (matches) {
        item.classList.add("is-visible");
      }
    });

    // A year marker only stays when at least one item below it is still shown.
    years.forEach((year) => {
      let hasVisibleItem = false;
      let node = year.nextElementSibling;
      while (node && !node.classList.contains("ctl-year")) {
        if (node.classList.contains("ctl-item") && !node.classList.contains("is-hidden")) {
          hasVisibleItem = true;
          break;
        }
        node = node.nextElementSibling;
      }
      year.classList.toggle("is-hidden", !hasVisibleItem);
    });
  }

  function initFilters() {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("is-active"));
        button.classList.add("is-active");
        applyFilter(button.dataset.filter);
      });
    });
  }

  revealOnScroll();
  initFilters();
})();
