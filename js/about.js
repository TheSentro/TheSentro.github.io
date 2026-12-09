(() => {
  const path = document.querySelector(".about-path");
  if (!path) return;

  const links = [...path.querySelectorAll(".about-path-link")];
  if (links.length === 0) return;

  const targets = links.map((link) => document.querySelector(link.hash));
  let updateScheduled = false;

  const updateActiveStep = () => {
    const activeLine = window.innerHeight * 0.4;
    let activeIndex = 0;

    targets.forEach((target, index) => {
      if (target && target.getBoundingClientRect().top <= activeLine) activeIndex = index;
    });

    links.forEach((link, index) => {
      if (index === activeIndex) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  };

  const scheduleUpdate = () => {
    if (updateScheduled) return;
    updateScheduled = true;
    window.requestAnimationFrame(() => {
      updateScheduled = false;
      updateActiveStep();
    });
  };

  updateActiveStep();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
})();
