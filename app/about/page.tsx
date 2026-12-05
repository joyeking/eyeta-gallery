import Image from "next/image";
import Link from "next/link";
import { ABOUT, SITE } from "@/data/copy";
import { EDITORIAL } from "@/data/rooms";

export default function AboutPage() {
  return (
    <main className="editorial-page">
      <section className="editorial-hero">
        <Image src={EDITORIAL.hero} alt="Figures and suns, EYETA collection" fill priority sizes="100vw" />
        <div className="editorial-shade" />
        <h1 className="display-title">{SITE.heroKicker}<br />{SITE.heroTitle}</h1>
      </section>
      <section className="editorial-card">
        <p className="eyebrow centered">{ABOUT.title}</p>
        <h2 className="section-serif">{ABOUT.kicker}</h2>
        <p className="body-copy">{ABOUT.body}</p>
        <div className="badge-row">
          {ABOUT.badges.map((b) => <span key={b} className="badge">{b}</span>)}
        </div>
        <div className="cta-row">
          <Link href="/reservation" className="pill">{ABOUT.ctas[0]}</Link>
          <Link href="/menu" className="pill ghost">{ABOUT.ctas[1]}</Link>
        </div>
      </section>
      <section className="editorial-split">
        <div className="split-image">
          <Image src={EDITORIAL.about} alt="About the museum" fill sizes="(max-width: 800px) 100vw, 45vw" />
        </div>
        <div className="split-copy">
          <p className="eyebrow">{ABOUT.storyTitle}</p>
          <p className="body-copy">{ABOUT.story}</p>
          <Link href="/reservation" className="text-link">START BOOKING →</Link>
        </div>
      </section>
    </main>
  );
}