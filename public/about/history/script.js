const historySection = document.querySelector(".history");
const historyItems = document.querySelectorAll(".history-item");

const sectionObserver = new IntersectionObserver(
  ([entry]) => {
    historySection.classList.toggle("timeline-visible", entry.isIntersecting);
  },
  {
    threshold: 0.18,
    rootMargin: "-8% 0px -8% 0px",
  }
);

const itemObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  },
  {
    threshold: 0.28,
    rootMargin: "0px 0px -8% 0px",
  }
);

if (historySection) {
  sectionObserver.observe(historySection);
}

historyItems.forEach((item) => itemObserver.observe(item));
