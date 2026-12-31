import { useEffect, useRef, useState } from "react";
import "./PhotoPage.css";

const BASE = import.meta.env.BASE_URL;

export default function PhotoPage({
  photo = "foto5.jpeg",
  sticker = "arbollorax.png",
  audio = "teamoaudioflop.ogg",
  note = "Sonando",
  alt = "Recuerdo",
  stickerAlt = "Reproducir audio",
  stickerStyle = {},
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const photoSrc = photo ? `${BASE}${photo}` : "";
  const stickerSrc = sticker ? `${BASE}${sticker}` : "";
  const audioSrc = audio ? `${BASE}${audio}` : "";

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onPlay = () => {
      setHasError(false);
      setIsPlaying(true);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);
    const onError = () => {
      setIsPlaying(false);
      setHasError(true);
    };

    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnded);
    el.addEventListener("error", onError);

    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("error", onError);
      el.pause();
    };
  }, [audioSrc]);

  async function toggleAudio(e) {
    e.stopPropagation();
    const el = audioRef.current;
    if (!el || !audioSrc) return;

    if (isPlaying) {
      el.pause();
      return;
    }

    try {
      await el.play();
    } catch {
      setHasError(true);
    }
  }

  return (
    <div className="photo-stage">
      <section className={`photo-page ${isPlaying ? "is-playing" : ""}`}>
        {photoSrc ? (
          <img src={photoSrc} alt={alt} className="photo-img" />
        ) : (
          <div className="photo-placeholder">Pon tu foto aquí</div>
        )}

        {audioSrc && <audio ref={audioRef} src={audioSrc} preload="none" />}

        <button
          type="button"
          className={`photo-sticker-btn ${stickerSrc ? "has-img" : ""} ${isPlaying ? "is-playing" : ""}`}
          style={stickerStyle}
          onClick={toggleAudio}
          aria-label={isPlaying ? "Pausar audio" : "Reproducir audio"}
          title={hasError ? "Audio no disponible" : isPlaying ? note : stickerAlt}
        >
          {stickerSrc ? (
            <img src={stickerSrc} alt={stickerAlt} />
          ) : (
            <span className="photo-sticker-fallback">Sticker</span>
          )}
        </button>

        {isPlaying && (
          <div className="photo-toast" aria-live="polite">
            <span className="photo-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{note}</span>
          </div>
        )}
      </section>
    </div>
  );
}