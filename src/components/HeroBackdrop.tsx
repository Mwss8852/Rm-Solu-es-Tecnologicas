
import { useEffect, useRef, useState } from "react";
import { site } from "../config/site";

export function HeroBackdrop() {
  const wrap = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const video = videoRef.current;

    if (!el || !video) return;

    let visible = true;

    // Configurações importantes para Safari e iPhone.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playVideo = () => {
      if (!visible || document.visibilityState === "hidden") return;

      video.muted = true;
      video.playsInline = true;

      if (video.paused) {
        video.play().catch((error) => {
          console.warn(
            "Não foi possível iniciar o vídeo do Hero:",
            error
          );
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
          playVideo();
        } else {
          video.pause();
        }
      },
      { threshold: 0.01 }
    );

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        playVideo();
      } else {
        video.pause();
      }
    };

    video.addEventListener("canplay", playVideo);
    document.addEventListener("visibilitychange", handleVisibility);

    observer.observe(el);
    playVideo();

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", playVideo);
      document.removeEventListener("visibilitychange", handleVisibility);
      video.pause();
    };
  }, []);

  const videoUrl = site.media.video;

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
          src={videoUrl}
          poster={site.media.videoPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onError={() => {
            console.error("Erro ao carregar vídeo:", videoUrl);
            setVideoError(true);
          }}
        />
      )}
    </div>
  );
}
