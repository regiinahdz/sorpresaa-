import { useEffect, useRef, useState } from "react";
import "./SongPage.css";

const BASE = import.meta.env.BASE_URL;

/* ✏️ PERSONALIZA AQUÍ
   Archivos: guárdalos en public/ y escribe solo el nombre, ej. "foto.jpg" */
const CONTENIDO = {
  titleTop: "Nuestra",
  titleSub: "canción",
  songTitle: "Something About Us",
  artist: "Daft Punk",
  audio: "something-about-us.mp3",
  cover: "daftpunk.jpg",
  stickerTopLeft: "amoramor.png",
  stickerBottomLeft: "meproyecte.png",
  polaroidPhoto: "granedit.jpeg",
  posterPhoto: "foto16.jpeg",
  autoPlay: true,
  loop: true,
};

/* Si la imagen no existe, muestra un recuadro en vez del icono roto */
function Pic({ src, label, className = "" }) {
  const [failed, setFailed] = useState("");
  if (!src || failed === src) {
    return <div className={`song-placeholder ${className}`}>{label}</div>;
  }
  return (
    <img
      src={src}
      alt={label}
      className={`song-img ${className}`}
      onError={() => setFailed(src)}
    />
  );
}

const STAR = "M0 -1 L.24 -.32 L.95 -.31 L.38 .12 L.59 .81 L0 .4 L-.59 .81 L-.38 .12 L-.95 -.31 L-.24 -.32 Z";
const SPARK = "M0 -1 Q.12 -.12 .7 0 Q.12 .12 0 1 Q-.12 .12 -.7 0 Q-.12 -.12 0 -1 Z";
const HEART = "M0 .8 C-1.6 -.3 -.9 -1.4 0 -.5 C.9 -1.4 1.6 -.3 0 .8 Z";

/* [x, y, tamaño, giro] */
const STARS = [[126,130,23,-12],[86,240,40,-15],[884,115,48,15],[886,228,22,8],[101,858,40,-10],[193,897,22,12],[923,765,26,10]];
const SPARKS = [[683,75,32,0],[744,61,10,0],[733,110,18,0],[316,245,28,0],[66,473,28,0],[611,322,14,0],[898,838,14,0]];
const HEARTS = [[398,342,24,-12],[909,470,30,12]];

const LINES = [
  "M806 165 L820 146 M815 196 L840 191 M812 224 L832 234",
  "M278 840 L309 834 M298 885 L322 862 M334 910 L346 882",
  "M736 877 L749 906 M761 862 L787 889",
];

const place = ([x, y, size, turn]) =>
  `translate(${x} ${y}) rotate(${turn}) scale(${size})`;

function Doodles() {
  return (
    <svg className="song-doodles" viewBox="0 0 993 960" aria-hidden="true">
      {STARS.map((p) => (
        <path key={`s${p[0]}`} d={STAR} transform={place(p)} fill="currentColor" />
      ))}
      {[[SPARKS, SPARK], [HEARTS, HEART]].map(([list, d]) =>
        list.map((p) => (
          <path key={`o${p[0]}`} d={d} transform={place(p)} className="song-outline" />
        ))
      )}
      {LINES.map((d) => (
        <path key={d} d={d} className="song-outline" />
      ))}
    </svg>
  );
}

export default function SongPage(props) {
  const {
    titleTop, titleSub, songTitle, artist, audio, cover, stickerTopLeft, stickerBottomLeft, polaroidPhoto, posterPhoto, autoPlay, loop,
  } = { ...CONTENIDO, ...props };

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  const audioSrc = audio ? `${BASE}${audio}` : "";
  const coverSrc = cover ? `${BASE}${cover}` : "";
  const topLeftSrc = stickerTopLeft ? `${BASE}${stickerTopLeft}` : "";
  const bottomLeftSrc = stickerBottomLeft ? `${BASE}${stickerBottomLeft}` : "";
  const polaroidSrc = polaroidPhoto ? `${BASE}${polaroidPhoto}` : "";
  const posterSrc = posterPhoto ? `${BASE}${posterPhoto}` : "";

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    setHasError(false);
    setProgress(0);

    const onPlay = () => {
      setHasError(false);
      setIsPlaying(true);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      if (!loop) {
        setIsPlaying(false);
        setProgress(0);
      }
    };
    const onTimeUpdate = () => setProgress(el.currentTime || 0);
    const onLoadedMetadata = () => setDuration(el.duration || 0);
    const onError = () => {
      setIsPlaying(false);
      setHasError(true);
    };

    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnded);
    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("loadedmetadata", onLoadedMetadata);
    el.addEventListener("error", onError);

    let cancelled = false;
    if (autoPlay && audioSrc) {
      el.play().catch(() => {
        if (!cancelled) setIsPlaying(false);
      });
    }

    return () => {
      cancelled = true;
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnded);
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("loadedmetadata", onLoadedMetadata);
      el.removeEventListener("error", onError);
      el.pause();
    };
  }, [audioSrc, autoPlay, loop]);

  async function togglePlay() {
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

  function seek(deltaSeconds) {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + deltaSeconds));
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  const pct = duration > 0 ? Math.min(100, (progress / duration) * 100) : 0;

  return (
    <div className="song-stage">
      <section className={`song-page ${isPlaying ? "is-playing" : ""}`}>
        <Doodles />

        <h2 className="song-title">
          <span className="song-title-top">{titleTop}</span>{" "}
          <span className="song-title-sub">{titleSub}</span>
        </h2>

        <Pic src={topLeftSrc} label="Sticker 1" className="song-sticker song-sticker--tl" />
        <Pic src={bottomLeftSrc} label="Sticker 2" className="song-sticker song-sticker--bl" />

        <div className="song-ipod">
          <div className="song-screen">
            <div className="song-now">
              <div className="song-cover">
                <Pic src={coverSrc} label="♪" />
              </div>
              <div className="song-info">
                <p className="song-track">{songTitle}</p>
                <p className="song-artist">{hasError ? "Sin audio" : artist}</p>
              </div>
            </div>
            <div className="song-bar">
              <span className="song-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="song-times">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="song-wheel" aria-label="Controles del iPod">
            <span className="song-menu">MUSIC</span>
            <button type="button" className="song-wheel-btn song-prev" onClick={() => seek(-10)} aria-label="Retroceder 10 segundos">⏮</button>
            <button type="button" className="song-wheel-btn song-next" onClick={() => seek(10)} aria-label="Adelantar 10 segundos">⏭</button>
            <button type="button" className="song-wheel-btn song-play" onClick={togglePlay} aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}>
              {isPlaying ? "❚❚" : "▶ ❚❚"}
            </button>
            <button type="button" className="song-center-btn" onClick={togglePlay} aria-label={isPlaying ? "Pausar" : "Reproducir"} />
          </div>
        </div>

        <figure className="song-polaroid">
          <span className="song-tape" aria-hidden="true" />
          <div className="song-frame">
            <Pic src={polaroidSrc} label="Foto" />
          </div>
        </figure>

        <figure className="song-poster">
          <Pic src={posterSrc} label="Póster" />
        </figure>

        {audioSrc && (
          <audio ref={audioRef} src={audioSrc} preload="auto" loop={loop} />
        )}
      </section>
    </div>
  );
}