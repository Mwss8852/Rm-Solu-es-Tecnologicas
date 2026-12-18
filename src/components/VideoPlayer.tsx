
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume1,
  Volume2,
  VolumeX,
  VideoOff,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

interface VideoPlayerProps {
  src?: string;
  poster?: string;
  title: string;
  width: number;
  height: number;
  autoPlay?: boolean;
}

type WebkitVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

// Caminho padrão do vídeo na pasta public/videos.
const DEFAULT_VIDEO = "/videos/video%20pc.mp4";

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";

  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);

  return `${m}:${sec.toString().padStart(2, "0")}`;
};

export function VideoPlayer({
  src = DEFAULT_VIDEO,
  poster,
  title,
  width,
  height,
  autoPlay = true,
}: VideoPlayerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);

  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(autoPlay);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState(false);
  const [barVisible, setBarVisible] = useState(true);

  const landscape = width >= height;

  const style = {
    "--ar": `${width} / ${height}`,
    "--ar-n": (width / height).toFixed(4),
  } as CSSProperties;

  // Exibe os controles temporariamente.
  const bump = useCallback(() => {
    setBarVisible(true);

    window.clearTimeout(hideTimer.current);

    hideTimer.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setBarVisible(false);
      }
    }, 2600);
  }, []);

  // Tenta iniciar o vídeo automaticamente, sempre sem áudio.
  useEffect(() => {
    const video = videoRef.current;

    if (!video || !autoPlay) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const startVideo = () => {
      if (!video.paused) return;

      video.play().catch((err: unknown) => {
        console.warn("Autoplay não permitido pelo navegador:", err);
      });
    };

    if (video.readyState >= 2) {
      startVideo();
    } else {
      video.addEventListener("canplay", startVideo, {
        once: true,
      });
    }

    return () => {
      video.removeEventListener("canplay", startVideo);
    };
  }, [autoPlay, src]);

  // Limpa o temporizador.
  useEffect(() => {
    return () => window.clearTimeout(hideTimer.current);
  }, []);

  // Detecta tela cheia.
  useEffect(() => {
    const onFs = () => {
      setFullscreen(
        document.fullscreenElement === wrapRef.current
      );
    };

    document.addEventListener("fullscreenchange", onFs);

    return () => {
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, []);

  // Reproduzir e pausar.
  const toggle = () => {
    const video = videoRef.current;

    if (!video || error) return;

    if (video.paused || video.ended) {
      setStarted(true);

      video.play().catch((err) => {
        console.error("Erro ao reproduzir vídeo:", err);
      });
    } else {
      video.pause();
    }

    bump();
  };

  // Controle de áudio.
  const toggleMute = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  };

  // Controle de volume.
  const changeVolume = (value: number) => {
    const video = videoRef.current;

    if (!video) return;

    video.volume = value;
    video.muted = value === 0;

    setVolume(value);
    setMuted(video.muted);
  };

  // Barra de progresso.
  const seek = (value: number) => {
    const video = videoRef.current;

    if (!video || !duration) return;

    video.currentTime = (value / 1000) * duration;
    setCurrent(video.currentTime);
  };

  // Tela cheia.
  const toggleFullscreen = () => {
    const element = wrapRef.current;
    const video = videoRef.current as WebkitVideo | null;

    if (!element || !video) return;

    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (element.requestFullscreen) {
      void element.requestFullscreen().catch(() => {
        video.webkitEnterFullscreen?.();
      });
    } else {
      video.webkitEnterFullscreen?.();
    }
  };

  const progress = duration
    ? (current / duration) * 1000
    : 0;

  const VolIcon =
    muted || volume === 0
      ? VolumeX
      : volume < 0.5
        ? Volume1
        : Volume2;

  const showBar = started && (barVisible || !playing);

  return (
    <div
      ref={wrapRef}
      className={`player neon neon--spin${
        landscape ? " player--wide" : ""
      }`}
      style={style}
      onPointerMove={bump}
      onFocus={bump}
    >
      {/* VÍDEO PRINCIPAL */}
      <video
        ref={videoRef}
        className="player__video"
        src={src}
        poster={poster}
        preload="auto"
        autoPlay={autoPlay}
        muted
        loop
        playsInline
        webkit-playsinline="true"
        aria-label={title}
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
          setError(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          setCurrent(e.currentTarget.currentTime);
        }}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
        }}
        onError={() => {
          console.error(
            "Erro ao carregar vídeo:",
            src,
            videoRef.current?.error
          );
          setError(true);
        }}
      >
        Seu navegador não suporta a reprodução de vídeo.
      </video>

      {/* ERRO DE CARREGAMENTO */}
      {error && (
        <div className="player__fallback" role="status">
          <VideoOff aria-hidden="true" />

          <strong>
            Vídeo indisponível no momento
          </strong>

          <span>
            Verifique o arquivo de vídeo e tente novamente.
          </span>
        </div>
      )}

      {/* BOTÃO CENTRAL */}
      {!error && !playing && (
        <button
          type="button"
          className="player__big"
          onClick={toggle}
          aria-label={
            started
              ? "Continuar vídeo"
              : "Reproduzir vídeo institucional"
          }
        >
          <span className="player__big-btn">
            <Play aria-hidden="true" />
          </span>
        </button>
      )}

      {/* CONTROLES */}
      {!error && (
        <div
          className={`player__bar${
            showBar ? "" : " is-hidden"
          }`}
        >
          <input
            type="range"
            className="prange"
            min={0}
            max={1000}
            step={1}
            value={progress}
            style={
              {
                "--p": `${progress / 10}%`,
              } as CSSProperties
            }
            onChange={(e) => {
              seek(Number(e.target.value));
            }}
            aria-label="Progresso do vídeo"
          />

          <div className="player__row">
            <button
              type="button"
              className="pbtn"
              onClick={toggle}
              aria-label={playing ? "Pausar" : "Reproduzir"}
            >
              {playing ? (
                <Pause aria-hidden="true" />
              ) : (
                <Play aria-hidden="true" />
              )}
            </button>

            <span className="ptime">
              {fmt(current)} / {fmt(duration)}
            </span>

            <span className="spacer" />

            {/* VOLUME */}
            <div className="vol">
              <button
                type="button"
                className="pbtn"
                onClick={toggleMute}
                aria-label={
                  muted ? "Ativar som" : "Silenciar"
                }
              >
                <VolIcon aria-hidden="true" />
              </button>

              <input
                type="range"
                className="prange"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                style={
                  {
                    "--p": `${
                      (muted ? 0 : volume) * 100
                    }%`,
                  } as CSSProperties
                }
                onChange={(e) => {
                  changeVolume(Number(e.target.value));
                }}
                aria-label="Volume"
              />
            </div>

            {/* TELA CHEIA */}
            <button
              type="button"
              className="pbtn"
              onClick={toggleFullscreen}
              aria-label={
                fullscreen
                  ? "Sair da tela cheia"
                  : "Tela cheia"
              }
            >
              {fullscreen ? (
                <Minimize aria-hidden="true" />
              ) : (
                <Maximize aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
