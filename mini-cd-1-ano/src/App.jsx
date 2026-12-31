import { useEffect, useRef, useState } from "react";
import CoverPage from "./CoverPage";
import LovePage from "./LovePage";
import LetterPage from "./LetterPage";
import StoryPage from "./StoryPage";
import PhotoPage from "./PhotoPage";
import CalendarPage from "./CalendarPage";
import NoviosPage from "./NoviosPage";
import CollagePage from "./CollagePage";
import LikesPage from "./LikesPage";
import SongPage from "./SongPage";
import SongsListPage from "./SongsListPage";
import SongsPartTwoPage from "./SongsPartTwoPage";
import FinalLetterPage from "./FinalLetterPage";
import BackCoverPage from "./BackCoverPage";
import "./App.css";

const PAGES = [
  { id: "cover", component: CoverPage, props: {} },
  { id: "love", component: LovePage, props: {} },
  { id: "letter", component: LetterPage, props: {} },
  { id: "story", component: StoryPage, props: {} },
  { id: "photo", component: PhotoPage, props: {} },
  { id: "calendar", component: CalendarPage, props: {} },
  { id: "novios", component: NoviosPage, props: {} },
  { id: "collage", component: CollagePage, props: {} },
  { id: "likes", component: LikesPage, props: {} },
  {
    id: "song",
    component: SongPage,
    props: {
      songTitle: "Something About Us",
      artist: "Daft Punk",
      audio: "something-about-us.mp3",
      stickerTopLeft: "amoramor.png",
      stickerBottomLeft: "meproyecte.png",
      autoPlay: true,
      loop: true,
    },
  },
  {
    id: "songs-list",
    component: SongsListPage,
    props: {
      catsSticker: "minionss.png",
    },
  },
  {
    id: "songs-part-two",
    component: SongsPartTwoPage,
    props: {},
  },
  {
    id: "final-letter",
    component: FinalLetterPage,
    props: {
      recipient: "Jorge:",
    },
  },
  { id: "back-cover", component: BackCoverPage, props: {} },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState("next");
  const touch = useRef(null);
  const [saliendo, setSaliendo] = useState(null); // hoja que se está pasando

  useEffect(() => {
    if (saliendo === null) return;
    const t = setTimeout(() => setSaliendo(null), 700);
    return () => clearTimeout(t);
  }, [saliendo]);

  // Pausa la música antes de cambiar de página
  const pausar = () => document.querySelectorAll("audio").forEach((a) => a.pause());

  const irA = (i) => {
    if (saliendo !== null || i < 0 || i >= PAGES.length) return;
    pausar();
    setDir(i > index ? "next" : "prev");
    setSaliendo(index);
    setIndex(i);
  };

  const cerrar = () => {
    pausar();
    setSaliendo(null);
    setIndex(0);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const alTeclear = (e) => {
      if (e.key === "ArrowRight") irA(index + 1);
      if (e.key === "ArrowLeft") irA(index - 1);
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  });

  const alTocar = (e) => {
    const ignorar = e.target.closest("input, button, audio, .why-backdrop, [data-no-swipe]");
    const conZoom = e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.05;
    touch.current = ignorar || conZoom ? null : e.touches[0];
  };

  const alSoltar = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.clientX;
    const dy = e.changedTouches[0].clientY - touch.current.clientY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      irA(index + (dx < 0 ? 1 : -1));
    }
    touch.current = null;
  };

  if (!open) {
    return (
      <main className="disco-inicio">
        <button type="button" className="disco-cd" onClick={() => setOpen(true)} aria-label="Abrir el disco">
          <span className="disco-brillo" />
          <span className="disco-centro">R ♡ J</span>
        </button>
        <p>toca el disco</p>
      </main>
    );
  }

  return (
    <main className="disco-vista">
      <div className="disco-libro" onTouchStart={alTocar} onTouchEnd={alSoltar} onTouchMove={(e) => e.touches.length > 1 && (touch.current = null)}>
        {[saliendo, index]
          .filter((i) => i !== null)
          .map((i) => {
            const { id, component: Page, props } = PAGES[i];
            let giro = "";
            if (saliendo !== null) {
              if (dir === "next" && i === saliendo) giro = "disco-hoja--sale";
              else if (dir === "prev" && i === index) giro = "disco-hoja--regresa";
              else giro = "disco-hoja--abajo";
            }
            return (
              <div key={id} className={`disco-hoja ${giro}`}>
                <Page {...props} />
              </div>
            );
          })}
      </div>

      <nav className="disco-controles" aria-label="Pasar página">
        <button type="button" onClick={() => irA(index - 1)} disabled={index === 0} aria-label="Anterior">‹</button>
        <button type="button" onClick={cerrar} aria-label="Volver al disco">◉</button>
        <span>{index + 1} / {PAGES.length}</span>
        <button type="button" onClick={() => irA(index + 1)} disabled={index === PAGES.length - 1} aria-label="Siguiente">›</button>
      </nav>
    </main>
  );
}