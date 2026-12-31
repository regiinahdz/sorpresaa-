import { useState } from "react";
import "./CoverPage.css";

const BASE = import.meta.env.BASE_URL;

const CONTENIDO = {
  subtitleTag: "para Jorge",

  // Tus fotos (guárdalas en public/ y escribe solo el nombre)
  strip1: "foto17.jpeg",
  strip2: "foto13.jpeg",
  strip3: "foto6.jpeg",
  heartPhoto: "foto10.jpeg",
  polaroidPhoto: "locos.png",
  stampPhoto: "foto3.jpeg",

  // Stickers opcionales (si los dejas vacíos, muestra un placeholder)
  stickerCat1: "mamado.png",
  stickerCat2: "moño.png",
  stickerBunnies: "snoopi.png",
  stickerBunnyBottom: "corcholata.png",
};

// Convierte una figura de esquinas en un borde de papel rasgado
function rasgado(puntos, fuerza = 7, semilla = 1) {
  let s = semilla;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5;
  const salida = [];
  puntos.forEach(([x1, y1], i) => {
    const [x2, y2] = puntos[(i + 1) % puntos.length];
    const largo = Math.hypot(x2 - x1, y2 - y1);
    const pasos = Math.max(1, Math.round(largo / 14));
    for (let k = 0; k < pasos; k++) {
      const t = k / pasos;
      const d = azar() * fuerza * 2;
      salida.push(`${x1 + (x2 - x1) * t - ((y2 - y1) / largo) * d},${y1 + (y2 - y1) * t + ((x2 - x1) / largo) * d}`);
    }
  });
  return salida.join(" ");
}

// [color, semilla, esquinas]
const PAPELES = [
  ["#532a6e", 3, [[-30, -30], [480, -30], [330, 130], [190, 300], [-30, 560]]],
  ["#a58bc3", 5, [[710, -30], [1030, -30], [1030, 210], [860, 130]]],
  ["#b79fd0", 9, [[-30, 640], [110, 730], [270, 1030], [-30, 1030]]],
  ["#4500ad", 11, [[1030, 540], [1030, 1030], [590, 1030], [730, 840], [880, 700]]],
];

// Cintas washi: [x, y, giro, ancho, color]
const CINTAS = [
  [330, 45, -28, 110, "#e8a9c4"],
  [930, 60, 42, 150, "#d9c7ee"],
  [55, 835, 40, 110, "#e8a9c4"],
];

function Slot({ src, label, className = "", imgClass = "" }) {
  const [failed, setFailed] = useState("");
  const hasImg = Boolean(src) && failed !== src;
  return (
    <div className={`cover-slot ${className} ${hasImg ? "has-img" : ""}`}>
      {hasImg ? (
        <img
          src={`${BASE}${src}`}
          alt={label}
          className={imgClass}
          onError={() => setFailed(src)}
        />
      ) : (
        <div className="cover-placeholder">{label}</div>
      )}
    </div>
  );
}

export default function CoverPage(props) {
  const data = { ...CONTENIDO, ...props };

  return (
    <div className="cover-stage">
      <section className="cover-page">
        {/* Papeles rasgados de fondo */}
        <svg className="cover-craft cover-craft--fondo" viewBox="0 0 1000 1000" aria-hidden="true">
          {PAPELES.map(([color, semilla, p]) => (
            <g key={color} className="cover-hoja">
              <polygon points={rasgado(p, 11, semilla)} fill="#f7f2ea" />
              <polygon points={rasgado(p, 5, semilla + 1)} fill={color} transform="translate(500 500) scale(.985) translate(-500 -500)" />
            </g>
          ))}
        </svg>

        {/* Cintas */}
        <svg className="cover-craft cover-craft--encima" viewBox="0 0 1000 1000" aria-hidden="true">
          {CINTAS.map(([x, y, giro, ancho, color], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${giro})`} opacity=".85">
              <polygon fill={color} points={rasgado([[-ancho / 2, -17], [ancho / 2, -17], [ancho / 2, 17], [-ancho / 2, 17]], 3, i + 40)} />
              <path d={`M${-ancho / 2 + 8} 0H${ancho / 2 - 8}`} stroke="#fff" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
            </g>
          ))}
        </svg>

        {/* Tira de 3 fotos a la izquierda */}
        <div className="cover-strip">
          <span className="cover-tape cover-tape--strip" aria-hidden="true" />
          <Slot src={data.strip1} label="Foto 1" className="cover-strip-slot" />
          <Slot src={data.strip2} label="Foto 2" className="cover-strip-slot" />
          <Slot src={data.strip3} label="Foto 3" className="cover-strip-slot" />
        </div>

        {/* Foto en corazón arriba a la derecha */}
        <div className="cover-heart-wrap">
          <svg width="0" height="0" aria-hidden="true">
            <clipPath id="cover-heart-clip" clipPathUnits="objectBoundingBox">
              <path d="M.5 .97 C.06 .68 0 .44 0 .29 C0 .12 .13 .02 .27 .02 C.39 .02 .47 .09 .5 .17 C.53 .09 .61 .02 .73 .02 C.87 .02 1 .12 1 .29 C1 .44 .94 .68 .5 .97Z" />
            </clipPath>
          </svg>
          <div className="cover-heart-shape">
            <Slot src={data.heartPhoto} label="Corazón" className="cover-heart-slot" />
          </div>
        </div>

        {/* Polaroid abajo a la izquierda */}
        <div className="cover-polaroid">
          <span className="cover-tape cover-tape--polaroid" aria-hidden="true" />
          <Slot src={data.polaroidPhoto} label="Polaroid" className="cover-polaroid-slot" />
        </div>

        {/* Estampilla pequeña abajo a la derecha */}
        <div className="cover-stamp">
          <Slot src={data.stampPhoto} label="Mini foto" className="cover-stamp-slot" />
        </div>

        {/* Recortes gigantes R + J < 3 */}
        <div className="cover-cutouts" aria-label="R más J menor que 3">
          <div className="cover-row-top">
            <span className="cover-cut cover-cut--r">R</span>
            <span className="cover-cut cover-cut--plus">+</span>
            <span className="cover-cut cover-cut--j">J</span>
          </div>
          <div className="cover-row-bottom">
            <span className="cover-doodle-heart" aria-hidden="true">♡</span>
            <span className="cover-cut cover-cut--lt">&lt;</span>
            <span className="cover-cut cover-cut--3">3</span>
          </div>
        </div>

        {/* Etiqueta "para Jorge" */}
        <div className="cover-tag-jorge">{data.subtitleTag}</div>

        {/* Cassette decorativo, sin texto */}
        <svg className="cover-cassette" viewBox="0 0 200 128" aria-hidden="true">
          <rect x="2" y="2" width="196" height="124" rx="12" fill="#c9b3e3" stroke="#2a1638" strokeWidth="3" />
          <rect x="14" y="13" width="172" height="80" rx="8" fill="#f5eedd" />
          <path d="M14 29 H186" stroke="#532a6e" strokeWidth="7" />
          <path d="M14 39 H186" stroke="#a58bc3" strokeWidth="5" />
          <path d="M14 82 H186" stroke="#e8a9c4" strokeWidth="6" />
          <rect x="42" y="46" width="116" height="30" rx="15" fill="#2a1638" />
          {[62, 138].map((x) => (
            <g key={x} transform={`translate(${x} 61)`}>
              <circle r="11" fill="#f5eedd" />
              <path className="cover-reel" d="M0 -10V10M-8.7 -5L8.7 5M-8.7 5L8.7 -5" />
              <circle r="4" fill="#532a6e" />
            </g>
          ))}
          <path fill="#e0678f" d="M100 70 C84 61 87 50 94 51 C98 51 100 55 100 55 C100 55 102 51 106 51 C113 50 116 61 100 70Z" />
          <path d="M44 126 L56 101 H144 L156 126" fill="#a58bc3" stroke="#2a1638" strokeWidth="3" />
          {[[11, 11], [189, 11], [11, 115], [189, 115], [72, 113], [128, 113]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#2a1638" />
          ))}
        </svg>

        {/* Slots para stickers */}
        <Slot src={data.stickerCat1} label="Gato 1" className="cover-sticker cover-sticker--cat1" />
        <Slot src={data.stickerCat2} label="Gato 2" className="cover-sticker cover-sticker--cat2" />
        <Slot src={data.stickerBunnies} label="Conejitos" className="cover-sticker cover-sticker--bunnies" />
        <Slot src={data.stickerBunnyBottom} label="Conejito" className="cover-sticker cover-sticker--bunny-b" />

        {/* Doodles minimalistas */}
        <svg className="cover-doodles" viewBox="0 0 1000 1000" aria-hidden="true">
          <path d="M55 55 L61 73 L80 73 L65 84 L70 102 L55 91 L40 102 L45 84 L30 73 L49 73 Z" />
          <path d="M745 480 L751 495 L766 495 L754 504 L758 519 L745 510 L732 519 L736 504 L724 495 L739 495 Z" />
          <path d="M505 85 L512 108 L535 115 L512 122 L505 145 L498 122 L475 115 L498 108 Z" />
          <path d="M758 380 L764 398 L782 404 L764 410 L758 428 L752 410 L734 404 L752 398 Z" />
          <path d="M380 705 L385 718 L398 723 L385 728 L380 741 L375 728 L362 723 L375 718 Z" />
        </svg>
      </section>
    </div>
  );
}