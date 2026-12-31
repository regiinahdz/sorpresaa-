import { useState } from "react";
import "./LetterPage.css";

const BASE = import.meta.env.BASE_URL;

function Slot({ src, label, className }) {
  const [failed, setFailed] = useState("");
  const hasImg = Boolean(src) && failed !== src;
  return (
    <div className={`letter-slot ${className} ${hasImg ? "has-img" : ""}`}>
      {hasImg ? (
        <img src={`${BASE}${src}`} alt={label} onError={() => setFailed(src)} />
      ) : (
        <div className="letter-placeholder">{label}</div>
      )}
    </div>
  );
}

function formatNums(text) {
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

const HEART = "M0 8 C-18 -4 -11 -18 0 -8 C11 -18 18 -4 0 8 Z";
/* [x, y, escala, giro] sobre un lienzo de 1024 x 1024 */
const HEARTS = [[867, 93, 1.3, 15], [883, 132, 0.7, 20], [176, 882, 1.3, -15], [222, 910, 0.75, -10]];
const SPARKS = [[822, 74], [867, 175], [152, 835], [137, 851], [181, 929]];

export default function LetterPage({
  topSticker = "perrocorazon.png",
  mainPhoto = "foto1.jpeg",
  extraStamp = "conquistador.png",
  snoopySticker = "haciendocartita.png",
  letter = "Holaaa amorcito, te hago este pequeño detalle para celebrar que ya llevamos 1 año juntitos. Espero que te guste, lo hice con mucho cariño, amor y dedicación.\nDisfrútalo!",
}) {
  return (
    <div className="letter-stage">
      <section className="letter-page">
        <svg className="letter-doodles" viewBox="0 0 1024 1024" aria-hidden="true">
          {HEARTS.map(([x, y, s, r]) => (
            <path key={x} d={HEART} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
          ))}
          {SPARKS.map(([x, y]) => (
            <path key={x} d={`M${x - 6} ${y}h12M${x} ${y - 7}v14`} />
          ))}
        </svg>

        <div className="letter-photo">
          <Slot src={mainPhoto} label="Foto principal" className="letter-photo-img" />
          <span className="letter-tape letter-tape--tr" />
          <span className="letter-tape letter-tape--bl" />
          <span className="letter-tape letter-tape--br" />
        </div>

        <Slot src={topSticker} label="Sticker arriba" className="letter-top" />

        <p className="letter-copy">{formatNums(letter)}</p>

        {extraStamp && <Slot src={extraStamp} label="Estampita extra" className="letter-stamp" />}

        <Slot src={snoopySticker} label="Snoopy carta" className="letter-snoopy" />
      </section>
    </div>
  );
}