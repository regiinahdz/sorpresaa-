import { useState } from "react";
import CalendarPage from "./CalendarPage"; // ajusta la ruta si está en /components

export default function App() {
  const [mode, setMode] = useState("december");

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 12,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          gap: 8,
          padding: 6,
          borderRadius: 999,
          background: "rgba(43, 24, 32, 0.85)",
          backdropFilter: "blur(6px)",
        }}
      >
        <button
          type="button"
          onClick={() => setMode("february")}
          style={{
            padding: "6px 12px",
            borderRadius: 999,
            border: 0,
            cursor: "pointer",
            fontWeight: 600,
            background: mode === "february" ? "#f4c3d3" : "transparent",
            color: mode === "february" ? "#4f1722" : "#fff4f7",
          }}
        >
          Febrero (ref)
        </button>

        <button
          type="button"
          onClick={() => setMode("december")}
          style={{
            padding: "6px 12px",
            borderRadius: 999,
            border: 0,
            cursor: "pointer",
            fontWeight: 600,
            background: mode === "december" ? "#f4c3d3" : "transparent",
            color: mode === "december" ? "#4f1722" : "#fff4f7",
          }}
        >
          Diciembre (25)
        </button>
      </div>

      {mode === "february" ? (
        <CalendarPage />
      ) : (
        <CalendarPage
          monthTitle="December"
          daysInMonth={31}
          startWeekday={2}
          highlightDay={25}
          highlightNote="1 año juntos · 25 de diciembre"
          sticker="gatitoscorazon.png"
          stamp="estampillaamor.png"
          note="Toca el 25 para leer"
        />
      )}
    </>
  );
}