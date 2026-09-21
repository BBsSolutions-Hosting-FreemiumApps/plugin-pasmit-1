(function () {
  "use strict";

  const timeline = document.getElementById("timeline");
  const items = Array.from(timeline.querySelectorAll(".ctl-item"));
  const years = Array.from(timeline.querySelectorAll(".ctl-year"));
  const filterButtons = Array.from(document.querySelectorAll(".ctl-filter"));

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let observer = null;

  // Sides alternate over the items still on screen, so a filtered timeline
  // keeps a left/right rhythm instead of stacking on one side.
  function assignSides() {
    let index = 0;
    items.forEach((item) => {
      if (item.classList.contains("is-hidden")) return;
      item.classList.toggle("is-left", index % 2 === 0);
      item.classList.toggle("is-right", index % 2 === 1);
      index += 1;
    });
  }

  function observeItems() {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    // Items already on screen stay as they are; only the ones further down
    // are hidden first and then animated in.
    const fold = window.innerHeight * 0.9;
    const animated = items.filter((item) => item.getBoundingClientRect().top > fold);
    animated.forEach((item) => item.classList.add("ctl-animate"));

    observer = new IntersectionObserver(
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

    animated.forEach((item) => observer.observe(item));
  }

  function applyFilter(category) {
    items.forEach((item) => {
      const matches = category === "all" || item.dataset.category === category;
      item.classList.toggle("is-hidden", !matches);
      if (matches) item.classList.add("is-visible");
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

    assignSides();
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

  assignSides();
  observeItems();
  initFilters();
})();
