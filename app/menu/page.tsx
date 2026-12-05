import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/copy";
import { EDITORIAL } from "@/data/rooms";
import { MenuTabs } from "@/components/ui/MenuTabs";

export default function MenuPage() {
  return (
    <main className="editorial-page">
      <section className="editorial-hero menu-hero">
        <Image src={EDITORIAL.menu} alt="Landscape of the Ethiopian highlands" fill priority sizes="100vw" />
        <div className="editorial-shade" />
        <h1 className="display-title">{SITE.menu}</h1>
        <Link href="/" className="hero-cta">ENTER THE JOURNEY →</Link>
      </section>
      <MenuTabs />
      <section className="editorial-card journey-cta">
        <p className="body-copy">Walk through the rooms, discover the works and stop in front of the art.</p>
        <Link href="/" className="pill">ENTER THE JOURNEY →</Link>
      </section>
    </main>
  );
}