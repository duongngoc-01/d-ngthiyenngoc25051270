(() => {
  const header = document.querySelector(".nav");
  const toggle = header.querySelector(".nav-toggle");
  const links = [...header.querySelectorAll(".nav-links a")];
  const sections = links.map((link) => document.querySelector(link.hash));
  const backToTop = document.querySelector(".to-top");

  function openMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  }

  toggle.addEventListener("click", () => openMenu(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", (event) => {
    if (!toggle.contains(event.target)) openMenu(false);
  });
  document.addEventListener("focusin", (event) => {
    if (!header.contains(event.target)) openMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      openMenu(false);
      toggle.focus();
    }
  });
  header.classList.add("interactive");

  let current = -1;
  function updateNavigation() {
    backToTop.hidden = window.scrollY < 400;
    let active = 0;
    for (let i = 1; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= header.offsetHeight + 20) active = i;
    }
    if (current === active) return;
    links[current]?.removeAttribute("aria-current");
    links[active].setAttribute("aria-current", "location");
    current = active;
  }
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", () => {
    openMenu(false);
    updateNavigation();
  });
  window.addEventListener("pageshow", updateNavigation);
  updateNavigation();
})();
