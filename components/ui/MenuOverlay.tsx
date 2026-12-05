"use client";
import Link from "next/link";
import { useState } from "react";
import { ARTISTS } from "@/data/copy";
import { useGallery } from "@/lib/store";

const TABS = ["ARTIST", "ART WORK", "EXHIBITIONS"] as const;

export function MenuOverlay() {
  const menuOpen = useGallery((s) => s.menuOpen);
  const setMenuOpen = useGallery((s) => s.setMenuOpen);
  const [tab, setTab] = useState<(typeof TABS)[number]>("ARTIST");

  if (!menuOpen) return null;
  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="MENU">
      <button type="button" className="overlay-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
      <p className="eyebrow">MENU</p>
      <div className="tab-row" role="tablist" aria-label="Menu sections">
        {TABS.map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? "tab active" : "tab"} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel">
        {tab === "ARTIST" &&
          ARTISTS.map((a) => (
            <article key={a.name} className="artist-entry">
              <h2>{a.name}</h2>
              <p>{a.bio}</p>
            </article>
          ))}
        {tab === "ART WORK" && (
          <article className="artist-entry"><h2>THE COLLECTION</h2><p>Paintings and works on paper from the EYETA collection, shown across four rooms.</p></article>
        )}
        {tab === "EXHIBITIONS" && (
          <article className="artist-entry"><h2>CURRENT EXHIBITION</h2><p>Ethiopian art and artists recognition exhibitions — in the gallery now.</p></article>
        )}
      </div>
      <nav className="overlay-nav" aria-label="Pages">
        <Link href="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link>
        <Link href="/menu" onClick={() => setMenuOpen(false)}>MENU</Link>
        <Link href="/reservation" onClick={() => setMenuOpen(false)}>RESERVATION</Link>
      </nav>
    </div>
  );
}