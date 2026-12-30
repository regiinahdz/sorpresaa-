import SongsPartTwoPage from "./SongsPartTwoPage";

const PART_TWO_SONGS = [
  {
    id: "p2-1",
    title: "Bésame mucho",
    artist: "Los Panchos",
    cover: "",
    discColor: "black",
  },
  {
    id: "p2-2",
    title: "Mine",
    artist: "Taylor Swift",
    cover: "",
    discColor: "purple",
  },
  {
    id: "p2-3",
    title: "Everywhere",
    artist: "Fleetwood Mac",
    cover: "",
    discColor: "black",
  },
];

export default function App() {
  return (
    <SongsPartTwoPage
      songs={PART_TWO_SONGS}
      discoBallSticker=""
      miniCdSticker=""
      starSticker=""
    />
  );
}