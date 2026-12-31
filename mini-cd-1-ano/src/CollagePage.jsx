import "./CollagePage.css";

const BASE = import.meta.env.BASE_URL;

const HEART = "M0 1.3 C-3 -.6 -1.800 -3 0 -1.300 C1.800 -3 3 -.6 0 1.300 Z";
const HEARTS = [[19, 8, 1], [15, 12, 0.6], [87, 11, 1.1], [96.500, 50, 0.7], [3.500, 66, 0.7]];
const SPARKS = [[25, 13], [81, 6], [93, 17], [3, 35], [97, 78]];

function Sticker({ src, alt, className = "" }) {
  if (!src) return null;
  return (
    <div className={`collage-sticker has-img ${className}`}>
      <img src={`${BASE}${src}`} alt={alt} />
    </div>
  );
}

export default function CollagePage({
  title = "persona favorita del mundo mundial",
  photos = ["foto7.jpeg", "foto8.jpeg", "foto9.jpeg", "foto10.jpeg", "foto11.jpeg", "foto12.jpeg", "foto13.jpeg", "foto14.jpeg", "foto15.jpeg"],
  bandaid = "",
  arrow = "",
  cornerSticker = "",
  note = "Te amo mucho noviecin superpromax, mua.",
}) {
  const slots = Array.from({ length: 9 }, (_, i) => photos[i] || "");

  return (
    <div className="collage-stage">
      <section className="collage-page">
        <h2 className="collage-title">{title}</h2>

        <svg className="collage-doodles" viewBox="0 0 100 100" aria-hidden="true">
          {/* flecha del título */}
          <path className="collage-line" d="M70 8 C78 7 80 13 75 18 M74.5 14.8 L75 18 L78.2 17.6" />
          {HEARTS.map(([x, y, k]) => (
            <path key={`h${x}`} className="collage-line" d={HEART} transform={`translate(${x} ${y}) scale(${k})`} />
          ))}
          {SPARKS.map(([x, y]) => (
            <path key={`s${x}`} className="collage-line" d={`M${x - 1.2} ${y}h2.4M${x} ${y - 1.5}v3`} />
          ))}
        </svg>

        <div className="collage-grid">
          {slots.map((src, i) => (
            <div key={i} className="collage-cell">
              {src ? (
                <img src={`${BASE}${src}`} alt={`Recuerdo ${i + 1}`} />
              ) : (
                <div className="collage-placeholder">{i + 1}</div>
              )}
              {[1, 3, 8].includes(i) && <span className="collage-tape" />}
            </div>
          ))}
        </div>

        {bandaid ? (
          <Sticker src={bandaid} alt="Curita" className="collage-bandaid" />
        ) : (
          <span className="collage-bandaid collage-bandaid--css" aria-hidden="true" />
        )}
        <Sticker src={arrow} alt="Flecha" className="collage-arrow" />

        {cornerSticker ? (
          <Sticker src={cornerSticker} alt="Sticker esquina" className="collage-corner-sticker" />
        ) : (
          <span className="collage-kiss" aria-hidden="true">♥</span>
        )}

        {note && <p className="collage-note">{note}</p>}
      </section>
    </div>
  );
}