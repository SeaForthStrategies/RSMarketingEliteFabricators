const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
);

revealItems.forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${Math.min(index * 70, 420)}ms`);
  revealObserver.observe(item);
});

const hero = document.querySelector(".welcome-hero");

const updateHeroMotion = () => {
  if (!hero) return;
  const progress = Math.min(window.scrollY / 700, 1);
  hero.style.setProperty("--hero-shift", `${progress * 42}px`);
};

updateHeroMotion();
window.addEventListener("scroll", updateHeroMotion, { passive: true });

const tabsRoot = document.querySelector(".tabs-shell");

if (tabsRoot) {
  const getTabButtons = () => Array.from(tabsRoot.querySelectorAll("[role='tab']"));
  const getTabPanels = () => Array.from(tabsRoot.querySelectorAll("[role='tabpanel']"));

  const activateTab = (button) => {
    const panelId = button.getAttribute("aria-controls");

    getTabButtons().forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    getTabPanels().forEach((panel) => {
      const isActive = panel.id === panelId;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });

    window.dispatchEvent(new Event("resize"));
  };

  tabsRoot.addEventListener("click", (event) => {
    const button = event.target.closest("[role='tab']");
    if (button) activateTab(button);
  });

  tabsRoot.addEventListener("keydown", (event) => {
    const button = event.target.closest("[role='tab']");
    if (!button) return;

    const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!direction) return;

    event.preventDefault();
    const tabButtons = getTabButtons();
    const currentIndex = tabButtons.indexOf(button);
    const nextButton = tabButtons[(currentIndex + direction + tabButtons.length) % tabButtons.length];
    nextButton.focus();
    activateTab(nextButton);
  });

  getTabButtons().forEach((button) => {
    button.tabIndex = button.classList.contains("is-active") ? 0 : -1;
  });

  window.__tabsReady = true;
}
