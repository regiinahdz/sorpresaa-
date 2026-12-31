import "./LovePage.css";

const BASE = import.meta.env.BASE_URL;

function Slot({ src, label, style }) {
  return (
    <div className="love-slot" style={style}>
      {src ? <img src={`${BASE}${src}`} alt={label} /> : <div className="love-placeholder">{label}</div>}
    </div>
  );
}

export default function LovePage({
  cherryStamp = "gatitoscorazon.png",
  ribbonFrame = "puppycorazon.png",
  cassetteStamp = "estampillaamor.png",
  meaning = ["1. Persona que hace que todo sea mas bonito.", "2. Tu en mi vida, mua ♡.",],}) {
  return (
    <div className="love-stage">
      <section className="love-page">
        <Slot
          src={cherryStamp}
          label="Estampilla corazón"
          style={{ left: "5%", top: "4%", width: "22%", height: "22%", transform: "rotate(-4deg)", zIndex: 3 }}
        />

        <Slot
          src={ribbonFrame}
          label="Perrito"
          style={{ right: "5%", top: "3%", width: "52%", height: "25%", transform: "rotate(2deg)", zIndex: 3 }}
        />

        <div className="love-def">
          <h1 className="love-title">Amor</h1>
          <div className="love-ipa">[Mi amor] Sustantivo</div>
          <hr className="love-rule" />
          <div className="love-meaning">
  {meaning.map((line, i) => (
    <p key={i} className="love-meaning-line">
      {line}
    </p>
  ))}
</div>
        </div>

        <Slot
          src={cassetteStamp}
          label="Estampilla LOVE"
          style={{ left: "24%", bottom: "3.5%", width: "52%", height: "21%", transform: "rotate(-1deg)", zIndex: 1 }}
        />
      </section>
    </div>
  );
}