"use client";

import { useEffect, useRef } from "react";

export default function VideoPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;

    const handleScroll = () => {
      if (!video || !video.duration) return;

      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrollPercent = scrollTop / docHeight;
      video.currentTime = scrollPercent * video.duration;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ height: "900vh" }}>
      <video
        ref={videoRef}
        src="/video.mkv"
        muted
        playsInline
        preload="auto"
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100vh",
          objectFit: "cover",
        }}
      />
    </div>
  );
}
