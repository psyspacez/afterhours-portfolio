"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 1021px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const main = document.querySelector("main");
      if (!main) return;

      const wordmark = main.querySelector("h1 .wordmark-text");
      if (wordmark && window.scrollY < 40) {
        gsap.fromTo(wordmark, { yPercent: 22 }, { yPercent: 0, duration: 0.8, ease: "power3.out", clearProps: "transform" });
      }

      main.querySelectorAll<HTMLElement>("[data-parallax]").forEach((frame) => {
        const photo = frame.querySelector("img");
        if (!photo) return;

        gsap.fromTo(photo, { yPercent: 18 }, {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "top 60%", scrub: true },
        });
      });

      const refresh = gsap.delayedCall(0.15, () => ScrollTrigger.refresh(true)).pause();
      const layout = new ResizeObserver(() => refresh.restart(true));
      layout.observe(main);

      return () => layout.disconnect();
    });

    return () => media.revert();
  }, []);

  return null;
}
