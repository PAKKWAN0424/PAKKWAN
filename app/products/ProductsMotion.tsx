"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ProductsMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const stageCards = gsap.utils.toArray<HTMLElement>(".products-stage-card");
      const opening = gsap.timeline({ defaults: { ease: "expo.out" } });
      opening
        .fromTo(".site-header-pages", { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05 })
        .fromTo(".products-hero-kicker", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: .9 }, "-=.55")
        .fromTo(".products-hero-word", { yPercent: 120, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.35, stagger: .12 }, "-=.72")
        .fromTo(".products-hero-copy>p,.products-hero-actions", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .12 }, "-=.85")
        .fromTo(stageCards, { clipPath: "inset(100% 0 0 0 round 32px)", y: 80, rotate: 5 }, { clipPath: "inset(0% 0 0 0 round 32px)", y: 0, rotate: 0, duration: 1.3, stagger: .14, ease: "expo.inOut" }, "-=1.12")
        .fromTo(".products-hero-stat", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .1 }, "-=.6");

      media.add("(min-width: 901px)", () => {
        if (!stageCards.length) return;
        const parallax = gsap.timeline({
          scrollTrigger: { trigger: ".products-hero", start: "top top", end: "bottom top", scrub: 1.55 },
        });
        if (stageCards[0]) parallax.to(stageCards[0], { yPercent: 11, ease: "none" }, 0);
        if (stageCards[1]) parallax.to(stageCards[1], { yPercent: -9, rotate: -1.5, ease: "none" }, 0);
        if (stageCards[2]) parallax.to(stageCards[2], { yPercent: 15, rotate: 1.5, ease: "none" }, 0);
      });

      gsap.fromTo(".directory-heading>div,.directory-heading>p", {
        y: 75,
        clipPath: "inset(0 0 100% 0)",
      }, {
        y: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: 1.15,
        stagger: .13,
        ease: "expo.inOut",
        scrollTrigger: { trigger: ".directory-heading", start: "top 78%", once: true },
      });
      gsap.fromTo(".catalog-toolbar", {
        scaleX: .84,
        transformOrigin: "center center",
        opacity: 0,
      }, {
        scaleX: 1,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".catalog-toolbar", start: "top 88%", once: true },
      });
    });

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return null;
}
