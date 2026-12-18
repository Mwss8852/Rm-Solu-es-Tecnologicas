
import { useEffect, useRef, useState } from "react";
import { site } from "../config/site";

export function HeroBackdrop() {
  const wrap = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    const videos = Array.from(
      el.querySelectorAll<HTMLVideoElement>("video")
    );

    let visible = true;

    const playVideos = () => {
      if (!visible) return;

      videos.forEach((video) => {
        video.muted = true;

        if (video.paused) {
          video.play().catch((error) => {
            console.warn(
              "Não foi possível iniciar o vídeo do Hero:",
              error
            );
          });
        }
      });
    };

    // Observa a visibilidade do Hero.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
          playVideos();
        } else {
          videos.forEach((video) => video.pause());
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);

    // Tenta iniciar a reprodução quando o vídeo estiver pronto.
    videos.forEach((video) => {
      video.addEventListener("canplay", playVideos);
    });

    playVideos();

    return () => {
      observer.disconnect();

      videos.forEach((video) => {
        video.removeEventListener("canplay", playVideos);
        video.pause();
      });
    };
  }, []);

  const videoUrl = site.media.video;

  const common = {
    src: videoUrl,
    poster: site.media.videoPoster,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "auto" as const,
    tabIndex: -1,
    onError: () => {
      console.error("Erro ao carregar vídeo:", videoUrl);
      setVideoError(true);
    },
  };

  return (
    <div
      className="hero__bg"
      ref={wrap}
      aria-hidden="true"
    >
      {videoError ? (
        <img
          className="hero__bg-main"
          src={site.media.videoPoster}
          alt=""
        />
      ) : (
        <>
          <video
            className="hero__bg-fill"
            {...common}
          />

          <video
            className="hero__bg-main"
            {...common}
          />
        </>
      )}
    </div>
  );
}
