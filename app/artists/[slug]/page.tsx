import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTIST_PROFILES } from "@/data/artistWorks";
import { EditorialNav } from "@/components/ui/EditorialNav";
import { CollectionIndex } from "@/components/ui/CollectionIndex";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return ARTIST_PROFILES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = ARTIST_PROFILES.find((a) => a.slug === slug);
  return { title: artist ? artist.name + " — EYETA" : "EYETA" };
}

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = ARTIST_PROFILES.find((a) => a.slug === slug);
  if (!artist) notFound();

  return (
    <main className="editorial-page artist-page">
      <EditorialNav crumb={artist.name} />
      <Reveal>
      <section className="editorial-hero artist-hero">
        <Image src={artist.portrait} alt={artist.name} fill priority sizes="100vw" />
        <div className="editorial-shade" />
        <h1 className="display-title">{artist.name}</h1>
      </section>
      </Reveal>
      <Reveal delay={80}>
      <section className="editorial-card">
        <p className="eyebrow centered">ARTIST</p>
        <p className="body-copy">{artist.bio}</p>
        <Link href="/menu" className="text-link">← BACK TO MENU</Link>
      </section>
      </Reveal>
      <Reveal delay={120}>
      <section className="works-section">
        <p className="eyebrow">SELECTED WORKS</p>
        {artist.note && <p className="body-copy">{artist.note}</p>}
        <div className="works-grid">
          {artist.works.map((work) => (
            <figure className="work-card" key={work.title}>
              <div className="work-image">
                <Image src={work.image} alt={work.title} fill sizes="(max-width: 700px) 100vw, 33vw" />
              </div>
              <figcaption>{work.title}</figcaption>
            </figure>
          ))}
        </div>
        <Link href="/" className="pill ghost">SEE THE WORK IN THE GALLERY</Link>
      </section>
      </Reveal>
      <Reveal delay={80}><CollectionIndex /></Reveal>
    </main>
  );
}