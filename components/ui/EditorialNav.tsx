import Link from "next/link";

export function EditorialNav({ crumb }: { crumb: string }) {
  return (
    <nav className="editorial-nav" aria-label="Page sections">
      <div className="breadcrumb">
        <Link href="/">INDEX / JOURNEY</Link>
        <span aria-hidden="true">/</span>
        <span>{crumb}</span>
      </div>
      <div className="editorial-nav-links">
        <Link href="/">JOURNEY</Link>
        <Link href="/menu">COLLECTION</Link>
        <Link href="/about">ABOUT</Link>
        <Link href="/reservation">BOOK A TOUR</Link>
      </div>
    </nav>
  );
}