// ============================================================
// Mobile nav toggle
// ============================================================
(function mobileNav() {
  const burger = document.getElementById("burger");
  const links = document.querySelector(".nav__links");
  if (!burger || !links) return;

  burger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
})();

// ============================================================
// Scroll-reveal
// ============================================================
(function reveals() {
  const targets = document.querySelectorAll(
    ".row, .tl-item, .work, .cred, .panel__right",
  );
  targets.forEach((t) => t.classList.add("reveal"));

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  targets.forEach((t) => io.observe(t));
})();

// ============================================================
// Footer year
// ============================================================
document.getElementById("year").textContent = new Date().getFullYear();
