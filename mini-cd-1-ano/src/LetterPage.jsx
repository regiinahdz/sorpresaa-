import "./LetterPage.css";

const BASE = import.meta.env.BASE_URL;

function Slot({ src, label, style, isPhoto = false }) {
  return (
    <div className={`letter-slot ${isPhoto ? "letter-photo" : ""}`} style={style}>
      {src ? (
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
          style={{ left: "4%", top: "4%", width: "20%", height: "18%", transform: "rotate(-6deg)", zIndex: 3 }}
        />

        <Slot
          src={mainPhoto}
          label="Foto principal"
          isPhoto
          style={{ left: "21%", top: "6%", width: "58%", height: "44%", transform: "rotate(1deg)", zIndex: 2 }}
        />

        <div className="letter-copy-wrap">
          <p className="letter-copy">{letter}</p>
        </div>

        <Slot
          src={extraStamp}
          label="Estampita extra"
          style={{ left: "5%", bottom: "4%", width: "20%", height: "18%", transform: "rotate(-4deg)", zIndex: 3 }}
        />

        <Slot
          src={snoopySticker}
          label="Snoopy carta"
          style={{ right: "3%", bottom: "3%", width: "36%", height: "25%", transform: "rotate(2deg)", zIndex: 3 }}
        />
      </section>
    </div>
  );
}