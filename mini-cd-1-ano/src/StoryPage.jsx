import "./StoryPage.css";

const BASE = import.meta.env.BASE_URL;

function formatText(text) {
  return String(text)
    .split(/(\d+|[()])/g)
    .map((part, i) => {
      if (!part) return null;
      if (/^\d+$|^[()]$/.test(part)) {
        return (
          <span key={i} className="regiletra-num">
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
}

function Polaroid({ src, label, className = "" }) {
  return (
    <div className={`polaroid ${className}`}>
      <div className="polaroid-frame">
        {src ? (
          <img src={`${BASE}${src}`} alt={label} />
        ) : (
          <div className="polaroid-placeholder">{label}</div>
        )}
      </div>
    </div>
  );
}

export default function StoryPage({
  photoTopRight = "foto2.jpeg",
  photoMidRight = "foto3.jpeg",
  photoBottomLeft = "foto4.jpeg",
  sticker = "gatolindo.png",
  topText = "Te conozco hace años, pero nunca pensé que te convertirías en mi persona favorita. Todo empezó cuando regresamos a hablar después de tanto tiempo (y pensé que me odiabas mucho), y como a la semana me mandaste mensaje, y desde ese mensaje ya no hemos dejado de hablar diario y de compartir momentos juntos. Hemos pasado por muchas cosas y hemos aprendido mucho el uno del otro, y eso me hace sentir muy feliz y agradecida de tenerte en mi vida.",
  bottomText = "Has sido mi primera vez de muchas cosas (diría que de todo) y te juro que no cambiaría nada de lo que hemos vivido. Gracias por todo lo que hemos pasado. Espero que nuestra historia se siga llenando de momentos bonitos y que nunca termine.",
  photoNote = "(para mí esta fue nuestra primera foto, creo que es otra pero no las tengo pq me odias)",
}) {
  const hasSticker = Boolean(sticker);

  return (
    <div className="story-stage">
      <section className="story-page">
        <div className="story-block-top">
          <h2 className="story-title-top">Nuestra</h2>
          <p className="story-copy-top">{formatText(topText)}</p>
        </div>

        <Polaroid src={photoTopRight} label="Foto 1" className="polaroid-1" />
        <Polaroid src={photoMidRight} label="Foto 2" className="polaroid-2" />

        <Polaroid src={photoBottomLeft} label="Foto 3" className="polaroid-3" />

        <div className={`story-sticker ${hasSticker ? "has-img" : ""}`}>
          {hasSticker ? (
            <img src={`${BASE}${sticker}`} alt="Sticker" />
          ) : (
            <div className="story-sticker-placeholder">Sticker</div>
          )}
        </div>

        <div className="story-block-bottom">
          <h2 className="story-title-mid">Historia</h2>
          <p className="story-copy-bottom">{formatText(bottomText)}</p>
        </div>

        <p className="story-photo-note">
          <span aria-hidden="true">← </span>
          {formatText(photoNote)}
        </p>
      </section>
    </div>
  );
}