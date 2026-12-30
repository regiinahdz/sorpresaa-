import "./CollagePage.css";

const BASE = import.meta.env.BASE_URL;

function Sticker({ src, alt, className = "" }) {
  if (!src) return null;
  return (
    <div className={`collage-sticker has-img ${className}`}>
      <img src={`${BASE}${src}`} alt={alt} />
    </div>
  );
}

export default function CollagePage({
  title = "Favorite Person",
  photos = [],
  bandaid = "",
  arrow = "",
  cornerSticker = "",
  note = "Te amo mucho noviecin superpromax, mua.",
}) {
  const slots = Array.from({ length: 9 }, (_, i) => photos[i] || "");

  return (
    <div className="collage-stage">
      <section className="collage-page">
        <header className="collage-header">
          <h2 className="collage-title">{title}</h2>
        </header>

        <Sticker src={bandaid} alt="Curita" className="collage-bandaid" />
        <Sticker src={arrow} alt="Flecha" className="collage-arrow" />

        <div className="collage-grid">
          {slots.map((src, i) => (
            <div key={i} className="collage-cell">
              {src ? (
                <img src={`${BASE}${src}`} alt={`Recuerdo ${i + 1}`} />
              ) : (
                <div className="collage-placeholder">{i + 1}</div>
              )}
            </div>
          ))}
        </div>

        <Sticker
          src={cornerSticker}
          alt="Sticker esquina"
          className="collage-corner-sticker"
        />

        {note && <p className="collage-note">{note}</p>}
      </section>
    </div>
  );
}