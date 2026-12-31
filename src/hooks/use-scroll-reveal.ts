import { useEffect } from "react";

// Same one-time 25px / 0.8s entrance as before, without a continuous scroll engine.
export function useScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!motion.matches)
            entry.target.animate(
              [{ transform: "translateY(25px)" }, { transform: "translateY(0)" }],
              { duration: 800, easing: "ease-out" },
            );
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    const mascot = document.querySelector(".mascot");
    let inView = false;
    const updateMascot = () =>
      mascot?.classList.toggle("is-visible", inView && !document.hidden && !motion.matches);
    const mascotObserver = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      updateMascot();
    });
    if (mascot) mascotObserver.observe(mascot);
    document.addEventListener("visibilitychange", updateMascot);
    motion.addEventListener("change", updateMascot);
    return () => {
      observer.disconnect();
      mascotObserver.disconnect();
      document.removeEventListener("visibilitychange", updateMascot);
      motion.removeEventListener("change", updateMascot);
    };
  }, []);
}
