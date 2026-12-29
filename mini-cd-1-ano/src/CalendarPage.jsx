import { useState } from "react";
import "./CalendarPage.css";

const BASE = import.meta.env.BASE_URL;
const WEEKDAYS = ["D", "L", "M", "M", "J", "V", "S"];

export default function CalendarPage({
  monthTitle = "February",
  daysInMonth = 28,
  startWeekday = 6,
  highlightDay = 22,
  highlightNote = "Nuestro primer año · 25 de diciembre",
  sticker = "gatitoscorazon.png",
  stamp = "estampillaamor.png",
  note = "",
}) {
  const [openNote, setOpenNote] = useState(false);

  const totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;
  const cells = Array.from({ length: totalCells }, (_, idx) => {
    const day = idx - startWeekday + 1;
    return day >= 1 && day <= daysInMonth ? day : null;
  });

  const stickerSrc = sticker ? `${BASE}${sticker}` : "";
  const stampSrc = stamp ? `${BASE}${stamp}` : "";

  return (
    <div className="cal-stage">
      <section className="cal-page">
        <div className="cal-washi" aria-hidden="true" />

        <div className="cal-card">
          <h2 className="cal-title">{monthTitle}</h2>

          <div className="cal-grid" role="grid" aria-label={monthTitle}>
            {WEEKDAYS.map((label, i) => (
              <div key={`${label}-${i}`} className="cal-head" role="columnheader">
                {label}
              </div>
            ))}

            {cells.map((day, idx) => {
              const isHighlighted = day === highlightDay;

              if (isHighlighted) {
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`cal-cell has-day is-highlight ${openNote ? "is-open" : ""}`}
                    onClick={() => setOpenNote((prev) => !prev)}
                    aria-expanded={openNote}
                    aria-label={`Día ${day}, ver nota`}
                  >
                    <span className="cal-num">{day}</span>
                  </button>
                );
              }

              return (
                <div
                  key={idx}
                  className={`cal-cell ${day ? "has-day" : "is-empty"}`}
                >
                  {day && <span className="cal-num">{day}</span>}
                </div>
              );
            })}
          </div>

          <div className="cal-footer">
            {stampSrc && (
              <img
                src={stampSrc}
                alt="Sello"
                className="cal-stamp"
              />
            )}

            {note && <p className="cal-note">{note}</p>}

            {stickerSrc && (
              <img
                src={stickerSrc}
                alt="Sticker"
                className="cal-sticker"
              />
            )}
          </div>

          {openNote && (
            <div className="cal-popover" role="dialog" aria-label="Nota del día">
              <p className="cal-popover-text">{highlightNote}</p>
              <button
                type="button"
                className="cal-popover-close"
                onClick={() => setOpenNote(false)}
                aria-label="Cerrar nota"
              >
                ×
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}