import Link from "next/link";
import { ARTWORKS, SPACES } from "@/data/rooms";

export function CollectionIndex() {
  return (
    <section className="collection-index">
      <p className="eyebrow">BROWSE THE COLLECTION</p>
      <div className="collection-index-list">
        {SPACES.map((room, i) => {
          const works = ARTWORKS.filter((a) => a.roomId === room.id);
          const first = works[0];
          return (
            <Link key={room.id} href={first ? "/?art=" + first.id : "/"} className="collection-index-row">
              <span className="collection-index-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="collection-index-name">{room.label}</span>
              <span className="collection-index-count">{works.length} WORKS</span>
              <span className="collection-index-arrow" aria-hidden="true">↗</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}