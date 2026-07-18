"use client";

import { useEffect, useRef } from "react";

export function ViewportVideo({ className, src, poster }: { className?: string; src: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isNearViewport = false;
    let sourceAttached = false;

    const syncPlayback = () => {
      const shouldPlay = isNearViewport && !document.hidden;
      if (!shouldPlay) {
        video.pause();
        return;
      }

      if (!sourceAttached) {
        video.src = src;
        video.load();
        sourceAttached = true;
      }
      void video.play().catch(() => undefined);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isNearViewport = entry.isIntersecting && entry.intersectionRatio >= .08;
      syncPlayback();
    }, { rootMargin: "0px", threshold: [0, .08, .2] });

    const handleVisibility = () => syncPlayback();
    observer.observe(video);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return <video ref={videoRef} className={className} muted loop playsInline preload="none" poster={poster} aria-hidden="true" />;
}
