import { useState } from "react";
import "./FinalLetterPage.css";

const BASE = import.meta.env.BASE_URL;

const DEFAULT_LEFT = [
  "Para finalizar con este detallito te quiero escribir una carta y pues ahí va.",
  "Primero te quiero decir gracias por todo lo que has hecho y haces por mí, de verdad nunca nadie me había demostrado lo que es querer a una persona románticamente y tú siempre me lo demuestras, aunque sea lo mínimo, para mí es lo máximo.",
  "Quiero que sepas que eres la persona que más quiero en este mundo y que siempre lo haré pase lo que pase, eres el amor de mi vida, me has dado tanto en tan poco y eso significa mucho para mí.",
];

const DEFAULT_RIGHT = [
  "La verdad nunca pensé que yo fuera una persona que merecía ser amada de esta forma, siempre me sentí insegura de muchas cosas, mi cuerpo o mi forma de ser y tú me has hecho sentir tan segura y tan feliz que no sé cómo agradecértelo.",
  "A veces me da miedo lastimarte o ser intensa contigo y con eso llegarte a perder porque sé por lo que has pasado y lo que menos quiero es ser otra más que te lastime. Hay veces que me llego a comparar con las exs, siento que si no me quisieras, ya no estaríamos juntos.",
  "Estos momentos son difíciles y me duele mucho no estar cerca de ti y me duele más que me sienta mal sin mi familia y la gente que quiero aquí. Por eso te pido por estos últimos días, tú sabes cómo funciono y que sobre pienso la mínima cosa y pienso en los peores escenarios, por eso te pido perdón y te agradezco que me escuches y me tengas paciencia.",
];

export default function LetterPage({
  recipient = "Romeo:",
  photo = "",
  envelopeSticker = "",
  leftParagraphs = DEFAULT_LEFT,
  rightParagraphs = DEFAULT_RIGHT,
}) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [envFailed, setEnvFailed] = useState(false);

  const photoSrc = photo ? `${BASE}${photo}` : "";
  const envSrc = envelopeSticker ? `${BASE}${envelopeSticker}` : "";

  return (
    <div className="letter-stage">
      <section className="letter-page">
        {/* Marco decorativo con esquinas curvas y destellos */}
        <svg className="letter-frame-svg" viewBox="0 0 1000 1000" aria-hidden="true">
          <path
            d="M 88 26 H 912 A 62 62 0 0 0 974 88 V 912 A 62 62 0 0 0 912 974 H 88 A 62 62 0 0 0 26 912 V 88 A 62 62 0 0 0 88 26 Z"
            fill="none"
            stroke="rgba(255, 226, 234, 0.55)"
            strokeWidth="2.5"
          />
          <path
            d="M 52 34 Q 54 50 70 52 Q 54 54 52 70 Q 50 54 34 52 Q 50 50 52 34 Z"
            fill="#ffdbe5"
          />
          <path
            d="M 948 34 Q 950 50 966 52 Q 950 54 948 70 Q 946 54 930 52 Q 946 50 948 34 Z"
            fill="#ffdbe5"
          />
          <path
            d="M 52 930 Q 54 946 70 948 Q 54 950 52 966 Q 50 950 34 948 Q 50 946 52 930 Z"
            fill="#ffdbe5"
          />
          <path
            d="M 948 930 Q 950 946 966 948 Q 950 950 948 966 Q 946 950 930 948 Q 946 946 948 930 Z"
            fill="#ffdbe5"
          />
        </svg>

        {/* Columna izquierda: título, sobre y primeros párrafos */}
        <div className="letter-col letter-col--left">
          <header className="letter-header">
            <h2 className="letter-recipient">{recipient}</h2>
            <svg className="letter-flourish" viewBox="0 0 420 75" aria-hidden="true">
              <path
                d="M 10 64 C 110 70, 225 56, 248 26 C 258 12, 240 6, 232 22 C 224 8, 206 16, 218 32 C 234 52, 315 66, 410 56"
                fill="none"
                stroke="#d85b81"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          </header>

          <div className="letter-envelope-wrap">
            {envSrc && !envFailed ? (
              <img
                src={envSrc}
                alt="Carta de amor"
                className="letter-envelope-img"
                onError={() => setEnvFailed(true)}
              />
            ) : (
              <svg className="letter-envelope-svg" viewBox="0 0 260 190" aria-hidden="true">
                <g transform="rotate(-7 130 95)">
                  <rect
                    x="18"
                    y="22"
                    width="224"
                    height="146"
                    rx="10"
                    fill="#fbf4ec"
                    stroke="#6d4337"
                    strokeWidth="4"
                  />
                  <path
                    d="M 22 164 L 106 96 M 238 164 L 154 96"
                    stroke="#6d4337"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 22 26 L 130 112 L 238 26"
                    fill="#f3e6d8"
                    stroke="#6d4337"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 130 132 C 130 132, 96 108, 96 86 C 96 72, 108 64, 120 68 C 125 70, 128 74, 130 78 C 132 74, 135 70, 140 68 C 152 64, 164 72, 164 86 C 164 108, 130 132, 130 132 Z"
                    fill="#c81d42"
                    stroke="#6d4337"
                    strokeWidth="3.5"
                  />
                </g>
              </svg>
            )}

            <span className="letter-spark letter-spark--1" aria-hidden="true">✦</span>
            <span className="letter-spark letter-spark--2" aria-hidden="true">✧</span>
            <span className="letter-spark letter-spark--3" aria-hidden="true">✦</span>
            <span className="letter-spark letter-spark--4" aria-hidden="true">✧</span>
          </div>

          <div className="letter-body">
            {leftParagraphs.map((text, i) => (
              <p key={i} className="letter-paragraph">
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* Columna derecha: foto con esquinas y continuación de la carta */}
        <div className="letter-col letter-col--right">
          <figure className="letter-photo-card">
            <span className="letter-corner letter-corner--tl" aria-hidden="true" />
            <span className="letter-corner letter-corner--tr" aria-hidden="true" />
            <span className="letter-corner letter-corner--bl" aria-hidden="true" />
            <span className="letter-corner letter-corner--br" aria-hidden="true" />

            <div className="letter-photo-frame">
              {photoSrc && !photoFailed ? (
                <img
                  src={photoSrc}
                  alt="Nosotros"
                  className="letter-photo-img"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="letter-placeholder">Foto</div>
              )}
            </div>
          </figure>

          <div className="letter-body">
            {rightParagraphs.map((text, i) => (
              <p key={i} className="letter-paragraph">
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}