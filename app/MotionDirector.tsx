"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionDirector() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    ScrollTrigger.config({ ignoreMobileResize: true });
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      const opening = gsap.timeline({ defaults: { ease: "power4.inOut" } });
      opening
        .set("body", { overflow: "hidden" })
        .fromTo(".opening-mark img", { scale: .72, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.05, ease: "expo.out" })
        .fromTo(".opening-rule", { scaleX: 0 }, { scaleX: 1, duration: .9, ease: "expo.inOut" }, "<.15")
        .to(".opening-mark", { y: -24, opacity: 0, duration: .55 }, "+=.25")
        .to(".opening-panel", { scaleY: 0, duration: 1.15, stagger: .09, transformOrigin: "top", ease: "expo.inOut" }, "<")
        .set(".opening-sequence", { display: "none" })
        .set("body", { overflow: "" })
        .fromTo(".site-header", { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power3.out" }, "-=.55")
        .fromTo(".hero-title-line", { yPercent: 118, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.15, stagger: .16, ease: "expo.out" }, "-=.7")
        .fromTo(".hero-lead", { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: "power3.out" }, "-=.72")
        .fromTo(".hero-actions > *", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .75, stagger: .11, ease: "power3.out" }, "-=.62")
        .fromTo(".hero-product", { clipPath: "inset(100% 0 0 0)", scale: 1.08 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.4, stagger: .16, ease: "expo.inOut" }, "-=1.15");

      media.add("(min-width: 901px)", () => {
        const heroParallax = gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.35 } });
        heroParallax
          .to(".hero-product-main img", { yPercent: 9, ease: "none" }, 0)
          .to(".hero-product-secondary img", { yPercent: -7, scale: 1.035, ease: "none" }, 0);

        if (document.querySelector(".about-video")) {
          gsap.to(".about-video", { scale: 1.06, yPercent: 3, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: 1.35 } });
        }
      });

      gsap.utils.toArray<HTMLElement>(".section:not(.about), .about, .contact").forEach((section) => {
        const heading = section.querySelector("h2");
        const description = section.querySelector(".section-title-row > p, .about-glass, .contact-top");
        if (heading) gsap.fromTo(heading, { clipPath: "inset(0 0 100% 0)", y: 80 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.25, ease: "expo.out", scrollTrigger: { trigger: section, start: "top 78%", once: true } });
        if (description) gsap.fromTo(description, { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 72%", once: true } });
      });

      gsap.fromTo(".cert-showcase", { clipPath: "inset(0 8% 0 8% round 36px)", y: 70 }, { clipPath: "inset(0 0% 0 0% round 36px)", y: 0, duration: 1.25, ease: "expo.out", scrollTrigger: { trigger: ".certifications", start: "top 62%", once: true } });
      gsap.fromTo(".business-catalog", { clipPath: "inset(0 100% 0 0 round 30px)", scale: .96 }, { clipPath: "inset(0 0% 0 0 round 30px)", scale: 1, duration: 1.25, ease: "expo.inOut", scrollTrigger: { trigger: ".business-catalog", start: "top 82%", once: true } });
      gsap.fromTo(".business-grid article", { y: 110, rotateX: 8, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.1, stagger: .16, ease: "power4.out", scrollTrigger: { trigger: ".business-grid", start: "top 78%", once: true } });
      gsap.fromTo(".brand-bubble", { scale: .35, opacity: 0, y: 70 }, { scale: 1, opacity: 1, y: 0, duration: 1.05, stagger: { each: .065, from: "center" }, ease: "expo.out", scrollTrigger: { trigger: ".brand-honeycomb", start: "top 78%", once: true } });
      gsap.fromTo(".contact-grid > div", { y: 80, clipPath: "inset(100% 0 0 0 round 22px)" }, { y: 0, clipPath: "inset(0% 0 0 0 round 22px)", duration: 1.05, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: ".contact-grid", start: "top 84%", once: true } });
      gsap.fromTo(".contact-form-wrap", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, ease: "power4.out", scrollTrigger: { trigger: ".contact-form-wrap", start: "top 82%", once: true } });
    });

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return <div ref={root} className="motion-director" aria-hidden="true"><div className="opening-sequence"><div className="opening-panel opening-panel-a" /><div className="opening-panel opening-panel-b" /><div className="opening-mark"><img src="/rbt-logo.avif" alt="" decoding="async" /><span className="opening-rule" /></div></div></div>;
}
