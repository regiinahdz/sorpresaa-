import "./LetterPage.css";

const BASE = import.meta.env.BASE_URL;

function Slot({ src, label, style, isPhoto = false }) {
  const hasImg = Boolean(src);
  return (
    <div
      className={`letter-slot ${isPhoto ? "letter-photo" : ""} ${hasImg ? "has-img" : ""}`}
      style={style}
    >
      {hasImg ? (
        <img src={`${BASE}${src}`} alt={label} />
      ) : (
        <div className="letter-placeholder">{label}</div>
      )}
    </div>
  );
}

export default function LetterPage({
  topSticker = "",
  mainPhoto = "",
  extraStamp = "",
  snoopySticker = "",
  letter = "Hola, te hago este pequeño detalle para celebrar nuestro primer año juntos. Espero que te guste, lo hice con mucho cariño.",
}) {
  return (
    <div className="letter-stage">
      <section className="letter-page">
        <Slot
          src={topSticker}
          label="Sticker arriba"
          style={{ left: "3.5%", top: "3.5%", width: "17%", height: "15%", transform: "rotate(-6deg)", zIndex: 3 }}
        />

        <Slot
          src={mainPhoto}
          label="Foto principal"
          isPhoto
          style={{ left: "23%", top: "6%", width: "56%", height: "39%", transform: "rotate(1deg)", zIndex: 2 }}
        />

        <div className="letter-copy-wrap">
          <p className="letter-copy">{letter}</p>
        </div>

        <Slot
          src={extraStamp}
          label="Estampita extra"
          style={{ left: "4.5%", bottom: "4%", width: "18%", height: "15%", transform: "rotate(-4deg)", zIndex: 3 }}
        />

        <Slot
          src={snoopySticker}
          label="Snoopy carta"
          style={{ right: "3.5%", bottom: "3.5%", width: "33%", height: "21%", transform: "rotate(2deg)", zIndex: 3 }}
        />
      </section>
    </div>
  );
}