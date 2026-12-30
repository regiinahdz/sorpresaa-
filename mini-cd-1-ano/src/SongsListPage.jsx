import "./SongsListPage.css";

const BASE = import.meta.env.BASE_URL;

const DEFAULT_SONGS = [
  {
    id: "song-1",
    title: "Soné",
    artist: "Zoé",
    cover: "",
    heart: false,
  },
  {
    id: "song-2",
    title: "Cariño",
    artist: "The Marías",
    cover: "",
    heart: true,
  },
];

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

function VinylRecord({ song, side }) {
  const coverSrc = song.cover ? `${BASE}${song.cover}` : "";

  return (
    <article className={`tracks-row tracks-row--${side}`}>
      <div className="tracks-vinyl-wrap">
        <div className="tracks-disc" aria-hidden="true">
          <span className="tracks-disc-grooves" />
          <span className="tracks-disc-label" />
        </div>

        <figure className="tracks-cover">
          {coverSrc ? (
            <img src={coverSrc} alt={`${song.title} - ${song.artist}`} />
          ) : (
            <div className="tracks-placeholder">Cover</div>
          )}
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
  catsSticker = "gatitoscorazon.png",
  sunSticker = "",
}) {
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
    </div>
  );
}