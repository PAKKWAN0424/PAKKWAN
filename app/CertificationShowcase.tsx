"use client";

import { useEffect, useRef, useState } from "react";

const certificates = [
  { src: "/certifications/ce-mt510.png", title: "CE · MT510", type: "Speaker Microphone" },
  { src: "/certifications/gallery/mt510-ce-bill.png", title: "CE · MT510", type: "Compliance Certificate" },
  { src: "/certifications/ce-mt218l.png", title: "CE · MT218L", type: "Earpiece" },
  { src: "/certifications/gallery/mt218l-ce-copy.png", title: "CE · MT218L", type: "Compliance Certificate" },
  { src: "/certifications/gallery/maxton-cert-1.png", title: "Maxton Certificate 01", type: "Product Compliance" },
  { src: "/certifications/gallery/maxton-cert-3.png", title: "Maxton Certificate 03", type: "Product Compliance" },
  { src: "/certifications/rohs-mt811.png", title: "RoHS · MT811", type: "Speaker Microphone" },
  { src: "/certifications/gallery/mt510-rohs.png", title: "RoHS · MT510", type: "Environmental Compliance" },
  { src: "/certifications/gallery/emc-certificate.webp", title: "EMC Certificate", type: "Electromagnetic Compatibility" },
  { src: "/certifications/gallery/emc-report.webp", title: "EMC Report", type: "Test Report" },
  { src: "/certifications/gallery/doc-declaration.webp", title: "Declaration of Conformity", type: "DOC" },
  { src: "/certifications/gallery/certificate-photo-1.jpg", title: "Product Certificate A", type: "Compliance Document" },
  { src: "/certifications/gallery/certificate-photo-2.jpg", title: "Product Certificate B", type: "Compliance Document" },
  { src: "/certifications/gallery/certificate-photo-3.jpg", title: "Product Certificate C", type: "Compliance Document" },
];

export function CertificationShowcase() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [center, setCenter] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!root.current) return;
      const rect = root.current.getBoundingClientRect();
      // Complete the turn while the showcase is still comfortably visible.
      // Using a negative end point made the user scroll past the panel before
      // the reverse face could settle at 180 degrees.
      const start = window.innerHeight * .05;
      const end = window.innerHeight * -.45;
      setProgress(Math.max(0, Math.min(1, (start - rect.top) / (start - end))));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (progress < .98 || paused) return;
    const timer = window.setInterval(() => {
      setCenter((current) => (current + 1) % certificates.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [progress, paused]);

  const previous = (center - 1 + certificates.length) % certificates.length;
  const next = (center + 1) % certificates.length;
  const ordered = [certificates[previous], certificates[center], certificates[next]];

  return (
    <div className="cert-reveal-track" ref={root}>
      <div className="cert-showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="cert-scene" style={{ transform: `rotateX(${progress * 180}deg)` }}>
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
        <div className="cert-side-controls" style={{ opacity: Math.max(0, (progress - .72) / .28), pointerEvents: progress > .78 ? "auto" : "none" }}>
          <button type="button" aria-label="Previous certificate" onClick={() => setCenter(previous)}>←</button>
          <button type="button" aria-label="Next certificate" onClick={() => setCenter(next)}>→</button>
        </div>
      </div>
    </div>
  );
}
