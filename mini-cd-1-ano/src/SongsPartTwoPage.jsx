import "./SongsPartTwoPage.css";

const BASE = import.meta.env.BASE_URL;

const DEFAULT_SONGS_TWO = [
  {
    id: "p2-1",
    title: "Bésame mucho",
    artist: "Los Panchos",
    cover: "",
    discColor: "black",
    side: "left",
  },
  {
    id: "p2-2",
    title: "Mine",
    artist: "Taylor Swift",
    cover: "",
    discColor: "purple",
    side: "right",
  },
  {
    id: "p2-3",
    title: "Everywhere",
    artist: "Fleetwood Mac",
    cover: "",
    discColor: "black",
    side: "left",
  },
];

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

function VinylRow({ song }) {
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
          {coverSrc ? (
            <img src={coverSrc} alt={`${song.title} - ${song.artist}`} />
          ) : (
            <div className="p2-placeholder">Cover</div>
          )}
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
  discoBallSticker = "",
  miniCdSticker = "",
  starSticker = "",
}) {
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
              key={song.id || song.title}
              song={{ ...song, side: idx === 1 ? "right" : "left" }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}