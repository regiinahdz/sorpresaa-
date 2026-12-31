import "./SongsPartTwoPage.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const BASE = import.meta.env.BASE_URL;

/* ✏️ PERSONALIZA AQUÍ (archivos dentro de public/)
   reason: por qué te recuerda a él
   audio: tu mp3 · start: segundo donde empieza el pedacito · seconds: cuánto dura */
const DEFAULT_SONGS_TWO = [
  {
    id: "p2-1",
    title: "Good Old-Fashioned Lover Boy",
    artist: "Queen",
    cover: "goflb.jpg",
    reason: "Es de mis canciones favoritas en general. Se me hace súper especial y divertida; si lo nuestro sonara como una canción, sin duda sería esta, sobre todo por 'When I'm not with you, think of me always', así espero que te sientas cuando no estoy contigo. Y como ya te he dicho antes, amor, me pareces alguien muy encantador, y justo así me suena esta canción.",
    audio: "goodold.mp3",
    start: 1,
    seconds: 40,
    discColor: "black",
    side: "left",
  },
  {
    id: "p2-2",
    title: "Lover",
    artist: "Taylor Swift",
    cover: "lover.jpg",
    reason: "Yo seeee que odias a Taylor, pero como esto es una carta de amor de lo que siento hacia ti, era inevitable ponerla. Siento que esta canción representa súper bien todo lo que quiero contigo: hacer todo juntos, que me acompañes a todos lados y estar siempre, para siempre, contigo.",
    audio: "lover.mp3",
    start: 0,
    seconds: 40,
    discColor: "purple",
    side: "right",
  },
  {
    id: "p2-3",
    title: "Soda Pop",
    artist: "Saja Boys",
    cover: "sodapop.png",
    reason: "Esta la verdad sola la puse porque me causa mucha gracia recordar que hubo un tiempo que te la bailaba, y se me hizo chistoso ponerla en el top, aparte si eres mi soda pop, te amo.",
    audio: "sodapop.mp3",
    start: 0,
    seconds: 30,
    discColor: "black",
    side: "left",
  },
];

/* Tarjeta con la razón: suena sola al abrirse */
function useSongModal() {
  const audioRef = useRef(null);
  const [song, setSong] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const stop = useCallback(() => {
    audioRef.current?.pause();
    audioRef.current = null;
    setPlaying(false);
  }, []);

  const close = useCallback(() => {
    stop();
    setSong(null);
  }, [stop]);

  function openSong(next) {
    stop();
    setError(false);
    setSong(next);
    if (!next.audio) return;

    /* El audio se crea aquí, dentro del clic, para que el navegador lo permita */
    const el = new Audio(`${BASE}${next.audio}`);
    const start = next.start || 0;
    const end = start + (next.seconds || 30);
    const restart = () => {
      el.currentTime = start;
      el.play().catch(() => {});
    };

    el.addEventListener("loadedmetadata", () => (el.currentTime = start));
    el.addEventListener("timeupdate", () => {
      if (el.currentTime >= end) restart(); // repite solo el pedacito
    });
    el.addEventListener("ended", restart);
    el.addEventListener("play", () => audioRef.current === el && setPlaying(true));
    el.addEventListener("pause", () => audioRef.current === el && setPlaying(false));
    el.addEventListener("error", () => audioRef.current === el && setError(true));

    audioRef.current = el;
    el.play().catch(() => {});
  }

  function toggle() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  /* Si cambias de página, la música se detiene */
  useEffect(() => stop, [stop]);

  useEffect(() => {
    if (!song) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [song, close]);

  const modal =
    song &&
    createPortal(
      <div className="why-backdrop" onClick={close}>
        <div
          className="why-card"
          role="dialog"
          aria-modal="true"
          aria-label={song.title}
          onClick={(e) => e.stopPropagation()}
        >
          <button type="button" className="why-close" onClick={close} aria-label="Cerrar" autoFocus>
            ✕
          </button>

          {song.cover && <img className="why-cover" src={`${BASE}${song.cover}`} alt="" />}

          <h3 className="why-title">{song.title}</h3>
          <p className="why-artist">{song.artist}</p>
          <p className="why-reason">{song.reason}</p>

          {song.audio && !error ? (
            <button type="button" className="why-play" onClick={toggle}>
              {playing ? "❚❚ Pausar" : "▶ Escuchar"}
            </button>
          ) : (
            <p className="why-artist">Sin audio</p>
          )}
        </div>
      </div>,
      document.body
    );

  return { openSong, modal };
}

function Slot({ src, alt, label, className = "" }) {
  const hasImg = Boolean(src);
  return (
    <div className={`p2-slot ${className} ${hasImg ? "has-img" : ""}`}>
      {hasImg ? (
        <img src={`${BASE}${src}`} alt={alt} />
      ) : (
        <div className="p2-placeholder">{label}</div>
      )}
    </div>
  );
}

function VinylRow({ song, onOpen }) {
  const coverSrc = song.cover ? `${BASE}${song.cover}` : "";
  const isRight = song.side === "right";

  return (
    <article className={`p2-row p2-row--${song.side}`}>
      <div className="p2-vinyl-wrap">
        <div
          className={`p2-disc p2-disc--${song.discColor || "black"}`}
          aria-hidden="true"
        >
          <span className="p2-disc-grooves" />
        </div>

        <figure className="p2-cover">
          <button
            type="button"
            className="song-open"
            onClick={() => onOpen(song)}
            aria-label={`Ver por qué: ${song.title}`}
          >
            {coverSrc ? (
              <img src={coverSrc} alt={`${song.title} - ${song.artist}`} />
            ) : (
              <span className="p2-placeholder">Cover</span>
            )}
            <span className="song-open-hint" aria-hidden="true">♪</span>
          </button>
        </figure>
      </div>

      <div className="p2-info">
        <h3 className="p2-song-title">
          {song.title} <span className="p2-dash">-</span>
          <br />
          {song.artist}
        </h3>
      </div>
    </article>
  );
}

export default function SongsPartTwoPage({
  songs = DEFAULT_SONGS_TWO,
  discoBallSticker = "bola.png",
  miniCdSticker = "chistoso.png",
  starSticker = "",
}) {
  const { openSong, modal } = useSongModal();
  const list = songs.slice(0, 3);

  return (
    <div className="p2-stage">
      <section className="p2-page">
        <Slot
          src={discoBallSticker}
          alt="Bola disco"
          label="Disco"
          className="p2-disco-ball"
        />

        <Slot
          src={miniCdSticker}
          alt="Mini CD con corazones"
          label="CD"
          className="p2-mini-cd"
        />

        {starSticker ? (
          <>
            <Slot
              src={starSticker}
              alt="Estrella azul"
              label="★"
              className="p2-star-img p2-star-img--1"
            />
            <Slot
              src={starSticker}
              alt="Estrella azul"
              label="★"
              className="p2-star-img p2-star-img--2"
            />
          </>
        ) : (
          <div className="p2-stars-fallback" aria-hidden="true">
            <span className="p2-star p2-star--1">★</span>
            <span className="p2-star p2-star--2">★</span>
          </div>
        )}

        <div className="p2-list">
          {list.map((song, idx) => (
            <VinylRow
              onOpen={openSong}
              key={song.id || song.title}
              song={{ ...song, side: idx === 1 ? "right" : "left" }}
            />
          ))}
        </div>
      </section>
      {modal}
    </div>
  );
}