"use client";

import { useEffect, useRef, useState } from "react";

const certificates = [
  { src: "/certifications/ce-mt510.png", title: "CE · MT510", type: "Speaker Microphone" },
  { src: "/certifications/rohs-mt811.png", title: "RoHS · MT811", type: "Speaker Microphone" },
  { src: "/certifications/ce-mt218l.png", title: "CE · MT218L", type: "Earpiece" },
];

export function CertificationShowcase() {
  const root = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setRevealed(true);
    }, { threshold: 0.42 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const ordered = certificates.map((_, index) => certificates[(index + offset) % certificates.length]);

  return (
    <div className={`cert-showcase ${revealed ? "is-revealed" : ""}`} ref={root}>
      <div className="cert-scene">
        <div className="cert-face cert-overview">
          <img src="/certifications/quality-system.jpg" alt="RBT quality management system and product range" />
          <span>SCROLL TO REVEAL CERTIFICATES</span>
        </div>
        <div className="cert-face cert-trio" aria-live="polite">
          {ordered.map((cert, index) => <article className={`cert-card cert-card-${index + 1}`} key={cert.src}>
            <img src={cert.src} alt={`${cert.title} certificate`} />
            <div><small>{cert.type}</small><strong>{cert.title}</strong></div>
          </article>)}
        </div>
      </div>
      <div className="cert-controls">
        <p><span>03</span> Selected compliance documents</p>
        <div><button type="button" aria-label="Previous certificate" onClick={() => setOffset((offset + 2) % 3)}>←</button><button type="button" aria-label="Next certificate" onClick={() => setOffset((offset + 1) % 3)}>→</button></div>
      </div>
    </div>
  );
}
