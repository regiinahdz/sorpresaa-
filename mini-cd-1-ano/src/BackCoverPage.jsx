const BASE = import.meta.env.BASE_URL;

export default function BackCoverPage() {
  return (
    <div className="back-cover">
      <img
        src={`${BASE}contraportadasquare.jpeg`}
        alt="Para Jorge. Fin. Hecho con amor, Regi"
      />
    </div>
  );
}