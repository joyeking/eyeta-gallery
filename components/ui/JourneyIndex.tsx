"use client";
import { SPACES, ARTWORKS } from "@/data/rooms";
import { useGallery } from "@/lib/store";

export function JourneyIndex() {
  const mode = useGallery((s) => s.mode);
  const setMode = useGallery((s) => s.setMode);
  const requestJump = useGallery((s) => s.requestJump);
  const closeInspect = useGallery((s) => s.closeInspect);

  return (
    <>
      <div className="view-toggle" role="group" aria-label="View">
        <button type="button" aria-pressed={mode === "journey"} className={mode === "journey" ? "on" : ""} onClick={() => setMode("journey")}>JOURNEY</button>
        <button type="button" aria-pressed={mode === "index"} className={mode === "index" ? "on" : ""} onClick={() => { closeInspect(); setMode("index"); }}>INDEX</button>
      </div>
      {mode === "index" && (
        <section id="rooms" className="index-view" aria-label="Gallery index">
          <h1 className="index-title">MUSEUM OF<br />ART IN ADDIS</h1>
          {SPACES.map((room, i) => (
            <section key={room.id} className="index-room">
              <h2>{String(i + 1).padStart(2, "0")} — {room.label}</h2>
              <ul>
                {ARTWORKS.filter((a) => a.roomId === room.id).map((art) => (
                  <li key={art.id}>
                    <button type="button" onClick={() => {
                      requestJump(art.position[0] + Math.sin(art.rotationY) * 2.2, art.position[2] + Math.cos(art.rotationY) * 2.2);
                      setMode("journey");
                    }}>
                      <span className="index-art-title">{art.title}</span>
                      <span className="index-art-artist">{art.artist}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
      )}
    </>
  );
}