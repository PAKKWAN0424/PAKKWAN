"use client";

import { useEffect, useState } from "react";

export function ProductCarousel({ images, label }: { images: string[]; label: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length < 2) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % images.length), 3200);
    return () => window.clearInterval(timer);
  }, [images.length, paused]);

  const move = (direction: number) => setActive((value) => (value + direction + images.length) % images.length);

  return (
    <div className="product-carousel" aria-label={`${label}产品图片画廊`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="carousel-stage">
        {images.map((src, index) => <img key={src} className={index === active ? "active" : ""} src={src} alt={`${label}产品素材 ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} />)}
      </div>
      <div className="carousel-controls">
        <button type="button" onClick={() => move(-1)} aria-label="上一张">←</button>
        <span><b>{String(active + 1).padStart(2, "0")}</b> / {String(images.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => move(1)} aria-label="下一张">→</button>
      </div>
      <div className="carousel-progress" aria-hidden="true"><span key={active} /></div>
    </div>
  );
}
