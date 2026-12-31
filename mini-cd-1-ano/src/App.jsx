import { useEffect, useState } from "react";
// 0. CoverPage (aún no la tienes)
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
// 13. BackCoverPage (aún no la tienes)

const ALL_PAGES = [
  // { id: "cover", label: "0. Portada", component: CoverPage, props: {} },
  { id: "love", label: "1. LovePage", component: LovePage, props: {} },
  { id: "letter", label: "2. LetterPage", component: LetterPage, props: {} },
  { id: "story", label: "3. StoryPage", component: StoryPage, props: {} },
  { id: "photo", label: "4. PhotoPage", component: PhotoPage, props: {} },
  { id: "calendar", label: "5. CalendarPage", component: CalendarPage, props: {} },
  { id: "novios", label: "6. NoviosPage", component: NoviosPage, props: {} },
  { id: "collage", label: "7. CollagePage", component: CollagePage, props: {} },
  { id: "likes", label: "8. LikesPage", component: LikesPage, props: {} },
  {
    id: "song",
    label: "9. SongPage",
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
    label: "10. SongsListPage",
    component: SongsListPage,
    props: {
      catsSticker: "minionss.png",
    },
  },
  {
    id: "songs-part-two",
    label: "11. SongsPartTwoPage",
    component: SongsPartTwoPage,
    props: {},
  },
  {
    id: "final-letter",
    label: "12. FinalLetterPage",
    component: FinalLetterPage,
    props: {
      recipient: "Jorge:",
    },
  },
  // { id: "back-cover", label: "13. Contraportada", component: BackCoverPage, props: {} },
];

// Deja solo el id que quieras revisar/personalizar ahorita (o pon todos para el flipbook)
const ACTIVE_PAGES = ALL_PAGES.filter((p) =>
  [
    "love",
    "letter",
    "story",
    "photo",
    "calendar",
    "novios",
    "collage",
    "likes",
    "song",
    "songs-list",
    "songs-part-two",
    "final-letter",
  ].includes(p.id)
);

export default function App() {
  const [index, setIndex] = useState(0);

  const safeIndex = Math.min(index, Math.max(0, ACTIVE_PAGES.length - 1));
  const current = ACTIVE_PAGES[safeIndex];
  const PageComponent = current?.component;

  // Pausa cualquier audio anterior al cambiar de página
  useEffect(() => {
    document.querySelectorAll("audio").forEach((el) => el.pause());
  }, [safeIndex]);

  if (!current || !PageComponent) {
    return (
      <main style={{ padding: 24, fontFamily: "sans-serif" }}>
        Activa al menos una página en <code>ACTIVE_PAGES</code>.
      </main>
    );
  }

  return (
    <div className="flipbook-app">
      <nav
        aria-label="Páginas del mini-CD"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          alignItems: "center",
          justifyContent: "center",
          padding: "8px 10px",
          background: "rgba(var(--purple-dark-rgb), 0.92)",
          backdropFilter: "blur(6px)",
        }}
      >
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={safeIndex === 0}
        >
          ←
        </button>

        {ACTIVE_PAGES.map((page, i) => (
          <button
            key={page.id}
            type="button"
            onClick={() => setIndex(i)}
            style={{
              fontWeight: i === safeIndex ? 700 : 400,
              opacity: i === safeIndex ? 1 : 0.72,
            }}
          >
            {page.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(ACTIVE_PAGES.length - 1, i + 1))}
          disabled={safeIndex === ACTIVE_PAGES.length - 1}
        >
          →
        </button>
      </nav>

      <PageComponent key={current.id} {...current.props} />
    </div>
  );
}