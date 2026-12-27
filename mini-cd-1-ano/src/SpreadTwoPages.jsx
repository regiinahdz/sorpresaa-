import { useState } from "react";
import "./SpreadTwoPages.css";

const BASE = import.meta.env.BASE_URL;

function ArtSlot({ src, label, style, className = "" }) {
  return (
    <div className={`abs-item sticker-cut ${className}`} style={style}>
      {src ? (
        <img src={`${BASE}${src}`} alt={label} />
      ) : (
        <div className="placeholder-box">{label}</div>
      )}
    </div>
  );
}

export default function SpreadTwoPages({
  assets = {},
  initialMeaning = "",
  letter = "Hola, te hago este pequeño detalle para celebrar nuestro primer año juntos. Espero que te guste, lo hice con mucho cariño.",
}) {
  const [meaning, setMeaning] = useState(initialMeaning);

  return (
    <div className="spread-stage">
      <div className="spread-wrap">
        {/* Página 1: Rosa (Love + rayita + estampitas) */}
        <section className="page-panel page-blush">
          <ArtSlot
            src={assets.cherryStamp}
            label="Estampita 1"
            style={{ left: "5%", top: "4%", width: "24%", height: "19%", transform: "rotate(-3deg)" }}
          />

          <ArtSlot
            src={assets.ribbonFrame}
            label="Estampita / marco"
            style={{ right: "5%", top: "7%", width: "44%", height: "35%", transform: "rotate(4deg)" }}
          />

          <div className="abs-item" style={{ left: "7%", top: "36%", width: "56%" }}>
            <h2 className="love-heading">Love</h2>
            <div className="love-ipa">(lʌv) noun</div>
            <input
              type="text"
              className="meaning-line-input"
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              placeholder="escribe aquí el significado..."
              aria-label="Significado de Love"
            />
          </div>

          <ArtSlot
            src={assets.extraStampLeft}
            label="Estampita extra"
            style={{ left: "5%", bottom: "11%", width: "21%", height: "14%", transform: "rotate(-6deg)" }}
          />

          <ArtSlot
            src={assets.cassetteStamp}
            label="Estampita 2"
            style={{ left: "29%", bottom: "7%", width: "44%", height: "18%", transform: "rotate(-2deg)" }}
          />
        </section>

        {/* Página 2: Vino (Foto + estampitas + carta) */}
        <section className="page-panel page-wine">
          <ArtSlot
            src={assets.topSticker}
            label="Estampita arriba"
            style={{ left: "6%", top: "4%", width: "27%", height: "14%", transform: "rotate(-4deg)" }}
          />

          <ArtSlot
            src={assets.mainPhoto}
            label="Foto principal"
            style={{ left: "16%", top: "13%", width: "68%", height: "34%", transform: "rotate(1deg)" }}
          />

          <div className="abs-item" style={{ left: "9%", top: "51%", width: "82%" }}>
            <p className="note-wine-text">{letter}</p>
          </div>

          <ArtSlot
            src={assets.extraStampRight}
            label="Estampita extra"
            style={{ left: "6%", bottom: "6%", width: "23%", height: "14%", transform: "rotate(-5deg)" }}
          />

          <ArtSlot
            src={assets.snoopySticker}
            label="Estampita Snoopy"
            style={{ right: "4%", bottom: "4%", width: "42%", height: "23%", transform: "rotate(2deg)" }}
          />
        </section>
      </div>
    </div>
  );
}