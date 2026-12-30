/**
 * Scroll-driven motion. The stylesheet decides what things look like; this file only
 * reports where they are, as custom properties and one class.
 *
 *   data-band    gets --o, from 0 (just entering) to 1 (open)
 *   data-scrub   gets --y, from 0 (bottom of the screen) to 1 (top of the screen)
 *   data-reveal  gets the class "seen" once, when it comes into view
 *
 * Nothing here runs unless <html> has the class "motion", which index.html leaves off
 * for people who ask their device for less movement.
 */
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export const motionOn = () => document.documentElement.classList.contains("motion");

export const watchMotion = (root: HTMLElement) => {
  if (!motionOn()) return () => {};

  let bands: HTMLElement[] = [];
  let scrubs: HTMLElement[] = [];
  let frame = 0;
  let last = window.scrollY;
  let speed = 0;

  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("seen");
        seen.unobserve(entry.target);
      }
    },
    // The tall top margin counts anything already scrolled past, so a quick jump leaves no gaps.
    { rootMargin: "100000px 0px -12% 0px" },
  );

  const update = () => {
    frame = 0;
    const height = window.innerHeight;
    const y = window.scrollY;
    const atEnd = y + height >= document.documentElement.scrollHeight - 4;
    speed += (Math.min(1, Math.abs(y - last) / 90) - speed) * 0.2;
    last = y;

    // Read everything first, then write, so the browser lays the page out once.
    const bandBoxes = bands.map((el) => el.getBoundingClientRect());
    const scrubBoxes = scrubs.map((el) => el.getBoundingClientRect());
    bands.forEach((el, i) => {
      const box = bandBoxes[i];
      if (box.top > height * 1.2 || box.bottom < 0) return;
      const open = Math.max(height * 0.42, height - box.height * 0.6);
      el.style.setProperty("--o", atEnd ? "1" : clamp((height - box.top) / (height - open)).toFixed(3));
    });
    scrubs.forEach((el, i) => {
      const box = scrubBoxes[i];
      if (box.top > height || box.bottom < 0) return;
      el.style.setProperty("--y", clamp((height - box.top) / (height + box.height)).toFixed(4));
      el.style.setProperty("--v", speed.toFixed(2));
    });
    if (speed > 0.02) frame = requestAnimationFrame(update);
  };
  const ask = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const collect = () => {
    bands = [...root.querySelectorAll<HTMLElement>("[data-band]")];
    scrubs = [...root.querySelectorAll<HTMLElement>("[data-scrub]")];
    root.querySelectorAll("[data-reveal]:not(.seen)").forEach((el) => seen.observe(el));
    ask();
  };

  collect();
  const added = new MutationObserver(collect);
  added.observe(root, { childList: true, subtree: true });
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  return () => {
    cancelAnimationFrame(frame);
    added.disconnect();
    seen.disconnect();
    window.removeEventListener("scroll", ask);
    window.removeEventListener("resize", ask);
  };
};
