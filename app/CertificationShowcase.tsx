"use client";

import { useEffect, useRef, useState } from "react";

const certificates = [
  { src: "/certifications/ce-mt510.avif", title: "CE · MT510", type: "Speaker Microphone" },
  { src: "/certifications/gallery/mt510-ce-bill.avif", title: "CE · MT510", type: "Compliance Certificate" },
  { src: "/certifications/ce-mt218l.avif", title: "CE · MT218L", type: "Earpiece" },
  { src: "/certifications/gallery/mt218l-ce-copy.avif", title: "CE · MT218L", type: "Compliance Certificate" },
  { src: "/certifications/gallery/maxton-cert-1.avif", title: "Maxton Certificate 01", type: "Product Compliance" },
  { src: "/certifications/gallery/maxton-cert-3.avif", title: "Maxton Certificate 03", type: "Product Compliance" },
  { src: "/certifications/rohs-mt811.avif", title: "RoHS · MT811", type: "Speaker Microphone" },
  { src: "/certifications/gallery/mt510-rohs.avif", title: "RoHS · MT510", type: "Environmental Compliance" },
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
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!root.current) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      setInView(entry.isIntersecting);
      if (!reduceMotion && entry.isIntersecting && entry.intersectionRatio >= .36) timer = window.setTimeout(() => setProgress(1), 1100);
    }, { threshold: [0, .12, .36, .52] });
    observer.observe(root.current);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [reduceMotion]);

  useEffect(() => {
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (reduceMotion || progress < .98 || paused || !inView || !pageVisible) return;
    const timer = window.setInterval(() => {
      setCenter((current) => (current + 1) % certificates.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [inView, pageVisible, progress, paused, reduceMotion]);

  const previous = (center - 1 + certificates.length) % certificates.length;
  const next = (center + 1) % certificates.length;
  const ordered = [certificates[previous], certificates[center], certificates[next]];

  return (
    <div className="cert-reveal-track" ref={root}>
      <div className={`cert-showcase${progress === 1 ? " is-revealed" : ""}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="cert-scene">
        <div className="cert-face cert-overview">
          {inView && <img src="/certifications/quality-system.jpg" alt="RBT quality management system and product range" decoding="async" />}
          <span className="cert-overview-label"><span data-lang-en>RBT QUALITY MANAGEMENT SYSTEM</span><span data-lang-zh>瑞博通质量管理体系</span></span>
        </div>
        <div className="cert-face cert-trio" aria-live="polite">
          {inView && ordered.map((cert, index) => <article className={`cert-card cert-card-${index + 1}`} key={cert.src}>
            <img src={cert.src} alt={`${cert.title} certificate`} decoding="async" />
            <div><small>{cert.type}</small><strong>{cert.title}</strong></div>
          </article>)}
        </div>
        </div>
        <div className="cert-side-controls" style={{ opacity: Math.max(0, (progress - .72) / .28), pointerEvents: progress > .78 ? "auto" : "none" }}>
          <button type="button" aria-label="Previous certificate" onClick={() => setCenter(previous)}>←</button>
          <button type="button" aria-label="Next certificate" onClick={() => setCenter(next)}>→</button>
        </div>
        <button className="cert-flip-toggle" type="button" onClick={() => setProgress((current) => current === 1 ? 0 : 1)}>{progress === 1 ? <><span data-lang-en>VIEW PRODUCT SYSTEM</span><span data-lang-zh>查看产品体系</span></> : <><span data-lang-en>VIEW CERTIFICATES</span><span data-lang-zh>查看认证证书</span></>}</button>
      </div>
    </div>
  );
}
