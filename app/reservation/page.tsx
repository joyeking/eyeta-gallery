import Image from "next/image";
import Link from "next/link";
import { RESERVATION } from "@/data/copy";
import { EDITORIAL } from "@/data/rooms";
import { ReservationForm } from "@/components/ui/ReservationForm";

export default function ReservationPage() {
  return (
    <main className="editorial-page">
      <section className="editorial-hero">
        <Image src={EDITORIAL.reservation} alt="Geometric portrait in ochre and brown" fill priority sizes="100vw" />
        <div className="editorial-shade" />
        <h1 className="display-title">BOOK<br />A TOUR</h1>
      </section>
      <section className="editorial-card reservation-card">
        <div className="ornament" aria-hidden="true">◇ ── RESERVATION ── ◇</div>
        <div className="cta-row"><Link href="/" className="pill ghost">EXPLORE THE GALLERY FIRST →</Link></div>
        <p className="body-copy">{RESERVATION.confirmation}</p>
        <ReservationForm />
      </section>
    </main>
  );
}