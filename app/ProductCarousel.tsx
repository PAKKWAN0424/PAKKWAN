"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export function ProductCarousel({ images, label }: { images: string[]; label: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const total = images.length + 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "180px 0px", threshold: .01 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (reduceMotion || paused || !inView || !pageVisible || total < 2) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % total), 3200);
    return () => window.clearInterval(timer);
  }, [inView, pageVisible, paused, reduceMotion, total]);

  const visibleImageIndexes = useMemo(() => {
    const normalize = (value: number) => (value + total) % total;
    return Array.from(new Set([normalize(active - 1), active, normalize(active + 1)]))
      .filter((index) => index < images.length);
  }, [active, images.length, total]);

  const move = (direction: number) => setActive((value) => (value + direction + total) % total);

  return (
    <div ref={root} className="product-carousel" aria-label={`${label}产品图片画廊`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="carousel-stage">
        {visibleImageIndexes.map((index) => <img key={images[index]} className={index === active ? "active" : ""} src={images[index]} alt={`${label}产品素材 ${index + 1}`} loading="lazy" decoding="async" aria-hidden={index !== active} />)}
        <div className={`carousel-more ${active === images.length ? "active" : ""}`}>
          <span>RBT PRODUCT COLLECTION</span>
          <strong>Explore More<br />Products</strong>
          <a href="#contact">Contact our team <b>↗</b></a>
        </div>
      </div>
      <div className="carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="上一张">←</button>
        <span><b>{String(active + 1).padStart(2, "0")}</b> / {String(total).padStart(2, "0")}</span>
        <button type="button" onClick={() => move(1)} aria-label="下一张">→</button>
      </div>
      <div className="carousel-progress" aria-hidden="true"><span key={active} /></div>
    </div>
  );
}
