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
  stamp = "",
  photo = "",
  flowersSticker = "",
  duoSticker = "",
  title = "Novios finally",
  text = "22 de febrero 2025, el día que tanto esperaba jajaja. Recuerdo tan bien ese día, fuimos a patinar y estaba cerrado y luego compramos una dona. Me llevaste a comer y me dijiste que si quería ser tu novia, no pude haber pedido algo mejor que ese día. Después de eso me compraste un lego de snoopy y cuando regrese a mi casa fui la niña más feliz del mundo. Te amo y gracias por esa bonita experiencia.",
}) {
  return (
    <div className="novios-stage">
      <section className="novios-page">
        <header className="novios-top">
          <Slot src={stamp} label="Sello" className="novios-stamp" />
          <h2 className="novios-title">{title}</h2>
        </header>

        <div className="novios-body">
          <div className="novios-copy-col">
            <span className="novios-doodle novios-doodle--hearts">♡♥</span>
            <p className="novios-copy">{formatWithNumFont(text)}</p>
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