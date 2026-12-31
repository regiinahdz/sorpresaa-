import "./SongsListPage.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const BASE = import.meta.env.BASE_URL;

/* ✏️ PERSONALIZA AQUÍ (archivos dentro de public/)
   reason: por qué te recuerda a él
   audio: tu mp3 · start: segundo donde empieza el pedacito · seconds: cuánto dura */
const DEFAULT_SONGS = [
  {
    id: "song-1",
    title: "Coming up roses",
    artist: "Harry Styles Flop",
    cover: "cupr.jpg",
    reason: "Probablemente no la conozcas, y la verdad ni siquiera es una canción de amor, pero justo esta parte que suena es la más especial para mí. Así, tal como entran los violines diciendo 'there's only me and you', siento que somos tú y yo: tú eres mi casita, mi lugar seguro, y exactamente así me haces sentir, como esta canción. (Aparte es aun mejor porque la escuhamos juntos en vivo muajaja)",
    audio: "harry.mp3",
    start: 0,
    seconds: 40,
    heart: false,
  },
  {
    id: "song-2",
    title: "Can't Help Falling in Love",
    artist: "Elvis Presley",
    cover: "chfil.jpg",
    reason: "Esta canción se me hace sumamente romantica. Siempre que escucho esta canción me acuerdo de ti. Simplemente me gustas mucho y no puedo evitar amarte tanto; siento que dice exactamente lo que siento por ti.",
    audio: "elvis.mp3",
    start: 0,
    seconds: 40,
    heart: true,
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
    <div className={`tracks-slot ${className} ${hasImg ? "has-img" : ""}`}>
      {hasImg ? (
        <img src={`${BASE}${src}`} alt={alt} />
      ) : (
        <div className="tracks-placeholder">{label}</div>
      )}
    </div>
  );
}

function VinylRecord({ song, onOpen, side }) {
  const coverSrc = song.cover ? `${BASE}${song.cover}` : "";

  return (
    <article className={`tracks-row tracks-row--${side}`}>
      <div className="tracks-vinyl-wrap">
        <div className="tracks-disc" aria-hidden="true">
          <span className="tracks-disc-grooves" />
          <span className="tracks-disc-label" />
        </div>

        <figure className="tracks-cover">
          <button
            type="button"
            className="song-open"
            onClick={() => onOpen(song)}
            aria-label={`Ver por qué: ${song.title}`}
          >
            {coverSrc ? (
              <img src={coverSrc} alt={`${song.title} - ${song.artist}`} />
            ) : (
              <span className="tracks-placeholder">Cover</span>
            )}
            <span className="song-open-hint" aria-hidden="true">♪</span>
          </button>
        </figure>
      </div>

      <div className="tracks-info">
        <h3 className="tracks-song-title">
          {song.title} <span className="tracks-dash">-</span>
          {song.heart && (
            <span className="tracks-title-heart" aria-hidden="true">
              {" "}♡
            </span>
          )}{" "}
          {song.artist}
        </h3>
      </div>
    </article>
  );
}

export default function SongsListPage({
  titleTop = "Canciones que",
  titleSub = "me recuerdan a ti",
  songs = DEFAULT_SONGS,
  catsSticker = "minionss.png",
  sunSticker = "masgatos.png",
}) {
  const { openSong, modal } = useSongModal();
  const list = songs.slice(0, 2);

  return (
    <div className="tracks-stage">
      <section className="tracks-page">
        {/* Destellos y estrellitas como en la referencia */}
        <span className="tracks-spark tracks-spark--tl1" aria-hidden="true">✧</span>
        <span className="tracks-spark tracks-spark--tl2" aria-hidden="true">✧</span>
        <span className="tracks-spark tracks-spark--tl3" aria-hidden="true">✦</span>
        <span className="tracks-spark tracks-spark--tr1" aria-hidden="true">✦</span>
        <span className="tracks-spark tracks-spark--tr2" aria-hidden="true">✦</span>
        <span className="tracks-heart tracks-heart--tr" aria-hidden="true">♡</span>

        <span className="tracks-star tracks-star--l" aria-hidden="true">★</span>
        <span className="tracks-star tracks-star--r1" aria-hidden="true">★</span>
        <span className="tracks-star tracks-star--r2" aria-hidden="true">★</span>

        <header className="tracks-header">
          <h2 className="tracks-title">
            <span className="tracks-title-top">{titleTop}</span>
            <span className="tracks-title-sub">{titleSub}</span>
          </h2>
        </header>

        <Slot
          src={catsSticker}
          alt="Gatitos abrazados"
          label="Gatitos"
          className="tracks-cats"
        />

        <div className="tracks-list">
          {list.map((song, idx) => (
            <VinylRecord
              onOpen={openSong}
              key={song.id || song.title}
              song={song}
              side={idx === 0 ? "left" : "right"}
            />
          ))}
        </div>

        <Slot
          src={sunSticker}
          alt="Sol"
          label="Sol"
          className="tracks-sun"
        />
      </section>
      {modal}
    </div>
  );
}