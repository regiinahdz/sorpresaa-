import "./StoryPage.css";

const BASE = import.meta.env.BASE_URL;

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
  photoTopRight = "",
  photoMidRight = "",
  photoBottomLeft = "",
  sticker = "",
  topText = "Hace un año te conocí y nunca pensé que te ibas a convertir en mi persona favorita. Todo empezó por las primeras pláticas, nuestras salidas y lo nerviosa que me ponía al inicio.",
  bottomText = "Has sido mi primera vez de muchas cosas y no cambiaría nada. Espero que nuestra historia se siga llenando de momentos bonitos.",
}) {
  const hasSticker = Boolean(sticker);

  return (
    <div className="story-stage">
      <section className="story-page">
        <div className="story-block-top">
          <h2 className="story-title-top">Nuestra</h2>
          <p className="story-copy-top">{topText}</p>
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
          <p className="story-copy-bottom">{bottomText}</p>
        </div>
      </section>
    </div>
  );
}