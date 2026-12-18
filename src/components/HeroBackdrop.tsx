
import { useEffect, useRef, useState } from "react";
import { site } from "../config/site";

export function HeroBackdrop() {
  const wrap = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = wrap.current;

    if (!video || !container) return;

    let active = true;
    let observer: IntersectionObserver | undefined;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const startVideo = async () => {
      if (!active || document.visibilityState === "hidden") return;

      try {
        video.muted = true;

        if (video.readyState < 2) {
          video.load();
        }

        await video.play();
      } catch (error) {
        console.warn("Autoplay do vídeo não iniciado:", error);
      }
    };

    const handleCanPlay = () => {
      startVideo();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        startVideo();
      } else {
        video.pause();
      }
    };

    video.addEventListener("loadeddata", handleCanPlay);
    video.addEventListener("canplay", handleCanPlay);
    document.addEventListener("visibilitychange", handleVisibility);

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startVideo();
          } else {
            video.pause();
          }
        },
        { threshold: 0 }
      );

      observer.observe(container);
    }

    // Tenta iniciar imediatamente e novamente quando estiver pronto.
    startVideo();

    return () => {
      active = false;
      observer?.disconnect();
      video.removeEventListener("loadeddata", handleCanPlay);
      video.removeEventListener("canplay", handleCanPlay);
      document.removeEventListener("visibilitychange", handleVisibility);
      video.pause();
    };
  }, []);

  return (
    <div className="hero__bg" ref={wrap} aria-hidden="true">
      {videoError ? (
        <img
          className="hero__bg-main"
          src={site.media.videoPoster}
          alt=""
        />
      ) : (
        <video
          ref={videoRef}
          className="hero__bg-main"
          src={site.media.video}
          poster={site.media.videoPoster}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          preload="auto"
          tabIndex={-1}
          onError={() => {
            console.error("Erro ao carregar vídeo:", site.media.video);
            setVideoError(true);
          }}
        />
      )}
    </div>
  );
}
