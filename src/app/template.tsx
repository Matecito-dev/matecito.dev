"use client";
import { useEffect, useRef } from "react";
import { animate, inView, stagger } from "motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const nodes = root.current.querySelectorAll<HTMLElement>("[data-enter]");
    const intro = nodes.length
      ? animate(
          nodes,
          { opacity: [0, 1], y: [18, 0] },
          { duration: 0.48, delay: stagger(0.07), ease: "easeOut" },
        )
      : null;
    const stopMascot = inView(
      root.current.querySelectorAll(".mascot"),
      (el) => {
        el.classList.add("playing");
        return () => el.classList.remove("playing");
      },
    );
    const stop = inView(root.current.querySelectorAll("[data-rise]"), (el) => {
      animate(
        el,
        { opacity: [0, 1], y: [32, 0] },
        {
          duration: 0.5,
          delay: el.matches(".cover, .studioService")
            ? Math.min(2, Array.from(el.parentElement!.children).indexOf(el)) *
              0.07
            : 0,
          ease: "easeOut",
        },
      );
    });
    return () => {
      stopMascot();
      stop();
      intro?.complete();
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
