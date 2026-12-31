import "./LikesPage.css";

const BASE = import.meta.env.BASE_URL;

/* ✏️ PERSONALIZA AQUÍ
   Imágenes: guárdalas en public/ y escribe solo el nombre, ej. "foto.jpg"
   Textos: \n hace un salto de línea (es opcional) */
const CONTENIDO = {
  titleTop: "Cosas que",
  titleSub: "me gustan de ti",
  snoopy: "locos.png",
  photo: "jorgehot.jpeg",
  leftTop: "La forma en la\nque siempre me\nhaces reír y\nsentirme feliz",
  leftBottom: "Tus besos,\ntus abrazos\ny como siempre\n me  estas cuidando",
  rightTop: "Que eres tan igual\ny tan diferente a mí.\nCada día aprendo \nalgo nuevo de ti o\n gracias a ti.",
  rightMid: "Me encanta\ntodo lo que me\nrecuerda a ti",
  bottomLeft: "La manera\nen la que te\npreocupas\npor mí",
  bottomCenter: "Amo tu manera de\namar a tus seres\nqueridos y a la\ngente que quieres",
  bottomRight: "Tus ojitos, tu\ncarita, tu pelo, tu\nboca, tus pestañas y\nbasicamente todo\nde ti",
};

function formatNums(text) {
  return text.split(/(\d+|[()])/g).map((part, i) => {
    if (!part) return null;
    if (/^\d+$|^[()]$/.test(part)) {
      return <span key={i} className="regiletra-num">{part}</span>;
    }
    return <span key={i}>{part}</span>;
  });
}

function Slot({ src, label, className = "" }) {
  return (
    <div className={`likes-slot ${className} ${src ? "has-img" : ""}`}>
      {src ? (
        <img src={`${BASE}${src}`} alt={label} />
      ) : (
        <div className="likes-placeholder">{label}</div>
      )}
    </div>
  );
}

/* Todos los adornos en un solo SVG: así nunca se desacomodan */
const ARROWS = [
  "M288 456 C262 460 240 446 221 423", "M221 441 L220 422 L238 427",
  "M294 543 C272 560 250 564 224 558", "M236 547 L222 558 L237 568",
  "M302 643 C300 665 285 683 270 678 C258 672 267 658 277 664 C288 673 270 695 245 707",
  "M249 692 L243 708 L261 709",
  "M470 694 C485 712 482 730 474 752", "M464 739 L474 753 L483 739",
  "M646 642 C676 648 698 667 704 690", "M689 682 L705 692 L708 674",
  "M632 525 C655 515 678 520 704 533", "M691 521 L706 534 L688 539",
  "M620 415 C638 390 662 383 663 398 C662 413 640 413 646 398 C652 382 668 370 688 362",
  "M671 358 L689 361 L681 378",
];

const HEART = "M0 6 C-14 -4 -9 -15 0 -7 C9 -15 14 -4 0 6 Z";
const HEARTS = [
  [107, 192, 1.6, -15], [140, 148, 1.0, -10],
  [800, 96, 1.7, 15], [866, 507, 1.2, 15],
];

const SPARK = "M0 -15 Q2 -2 11 0 Q2 2 0 15 Q-2 2 -11 0 Q-2 -2 0 -15 Z";
const SPARKS = [
  [150, 215, 1.1], [823, 142, 1.1], [784, 221, 0.85],
  [864, 273, 1.1], [100, 834, 1],
];

const DOODLES = [
  "M42 514 L60 517 M59 489 L69 507 M80 480 L81 500",
  "M827 701 L837 683 M843 711 L861 699 M848 724 L866 723",
  "M79 751 C62 760 70 776 76 781 C64 782 62 794 76 796 C64 801 66 813 80 815",
  "M121 846 q6 14 15 2 q8 13 18 -2",
  "M808 265 q9 -13 15 -3 q5 8 14 -4",
];

function Doodles() {
  return (
    <svg className="likes-doodles" viewBox="0 0 918 917" aria-hidden="true">
      <g className="likes-stroke">
        {ARROWS.map((d) => <path key={d} d={d} />)}
        {DOODLES.map((d) => <path key={d} d={d} />)}
        {HEARTS.map(([x, y, s, r]) => (
          <path key={`h${x}`} d={HEART}
            transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
        ))}
        {SPARKS.map(([x, y, s]) => (
          <path key={`s${x}`} d={SPARK}
            transform={`translate(${x} ${y}) scale(${s})`} />
        ))}
      </g>
      <circle className="likes-dot" cx="882" cy="302" r="4" />
    </svg>
  );
}

export default function LikesPage(props) {
  const {
    titleTop, titleSub, snoopy, photo, leftTop, leftBottom, rightTop, rightMid, bottomLeft, bottomCenter, bottomRight,
  } = { ...CONTENIDO, ...props };

  const reasons = {
    lt: leftTop, lb: leftBottom, bl: bottomLeft, bc: bottomCenter,
    br: bottomRight, rm: rightMid, rt: rightTop,
  };

  return (
    <div className="likes-stage">
      <section className="likes-page">
        <h2 className="likes-title">
          <span className="likes-title-top">{titleTop}</span>{" "}
          <span className="likes-title-sub">{titleSub}</span>
        </h2>

        <Slot src={snoopy} label="Snoopy" className="likes-snoopy" />
        <Doodles />

        <div className="likes-polaroid">
          <div className="likes-polaroid-frame">
            {photo ? (
              <img src={`${BASE}${photo}`} alt="Foto central" />
            ) : (
              <div className="likes-placeholder">Foto</div>
            )}
          </div>
          {["tl", "tr", "bl", "br"].map((c) => (
            <span key={c} className={`likes-corner likes-corner--${c}`} />
          ))}
        </div>

        {Object.entries(reasons).map(([pos, text]) => (
          <p key={pos} className={`likes-reason likes-reason--${pos}`}>
            {formatNums(text)}
          </p>
        ))}
      </section>
    </div>
  );
}