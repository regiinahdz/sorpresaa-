import "./NoviosPage.css";

const BASE = import.meta.env.BASE_URL;

function Slot({ src, label, className = "" }) {
  const hasImg = Boolean(src);
  return (
    <div className={`novios-slot ${className} ${hasImg ? "has-img" : ""}`}>
      {hasImg ? (
        <img src={`${BASE}${src}`} alt={label} />
      ) : (
        <div className="novios-placeholder">{label}</div>
      )}
    </div>
  );
}

function formatWithNumFont(text) {
  return text.split(/(\d+|[()])/g).map((part, i) => {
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

export default function NoviosPage({
  stamp = "gatitoscorazon.png",
  photo = "foto6.jpeg",
  flowersSticker = "ranitas.png",
  duoSticker = "corazonflores.png",
  title = "Novios lindos",
  subtitle = "(al fin)",
  text = "25 de diciembre del 2025. Después de tanto insistirme que fuera tu novia (obvio no, JAJAJA), por fin te dije que sí, muajaja.\n\nMe acuerdo clarito de lo nerviosa que estaba porque me ibas a presentar a tus papás y yo te veía súper nervioso, pero jamás imaginé que era porque me ibas a pedir ahí mismo.\n\nLuego me diste mis primeras flores y, te lo juro, no pude haber pedido algo mejor, ya me sentía parte de tu vida, y que me lo demostraras así se sintió muy muy bonito. Cuando regresé a casa ese día fui la persona más feliz del mundo. Te amo, gracias por ese día.",
}) {
  return (
    <div className="novios-stage">
      <section className="novios-page">
        <header className="novios-top">
          <Slot src={stamp} label="Sello" className="novios-stamp" />
          <h2 className="novios-title">
            {title}
            <span className="novios-alfin">{subtitle}</span>
          </h2>
        </header>

        <div className="novios-body">
          <div className="novios-copy-col">
            <span className="novios-doodle novios-doodle--hearts">♡♥</span>
            <div className="novios-copy">
              {text.split("\n\n").map((parrafo, i) => (
                <p key={i}>{formatWithNumFont(parrafo)}</p>
              ))}
            </div>
            <span className="novios-doodle novios-doodle--star">✦</span>
          </div>

          <div className="novios-photo-col">
            <div className="novios-photo-card">
              <div className="novios-photo-frame">
                {photo ? (
                  <img src={`${BASE}${photo}`} alt="Foto del 22 de febrero" />
                ) : (
                  <div className="novios-placeholder">Foto</div>
                )}
              </div>
            </div>
          </div>

          <Slot src={flowersSticker} label="Flores" className="novios-flowers" />
          <Slot src={duoSticker} label="Dúo" className="novios-duo" />
        </div>
      </section>
    </div>
  );
}