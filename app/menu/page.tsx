import Image from "next/image";
import Link from "next/link";
import { ARTISTS, SITE } from "@/data/copy";
import { EDITORIAL } from "@/data/rooms";

export default function MenuPage() {
  return (
    <main className="editorial-page">
      <section className="editorial-hero menu-hero">
        <Image src={EDITORIAL.menu} alt="Landscape of the Ethiopian highlands" fill priority sizes="100vw" />
        <div className="editorial-shade" />
        <h1 className="display-title">{SITE.menu}</h1>
      </section>
      <section className="editorial-card tab-strip">
        <span className="tab-label active">ARTIST</span><span className="tab-label">ART WORK</span><span className="tab-label">EXHIBITIONS</span>
      </section>
      {ARTISTS.map((artist, i) => (
        <section className="artist-card" key={artist.name} id={artist.name.toLowerCase().replace(/\s+/g, "-")}>
          <div className="artist-image">
            <Image
              src={[EDITORIAL.artistMezgebu, EDITORIAL.artistZerihun, EDITORIAL.artistJulie][i]}
              alt={artist.name}
              fill
              sizes="(max-width: 800px) 100vw, 40vw"
            />
          </div>
          <div className="artist-copy">
            <p className="eyebrow">ARTIST</p>
            <h2>{artist.name}</h2>
            <p className="body-copy">{artist.bio}</p>
            <Link href={"/artists/" + artist.name.toLowerCase().replace(/\s+/g, "-")} className="text-link">VIEW ARTIST’S WORK →</Link>
          </div>
        </section>
      ))}
    </main>
  );
}