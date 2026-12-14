import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="container">
        <span className="kicker reveal">Page not found</span>
        <h1 className="display-xl reveal" style={{ marginTop: 24 }}>
          <span className="line">This room isn&apos;t</span>
          <span className="line">decorated yet.</span>
        </h1>
        <p className="lead reveal">
          The page you&apos;re looking for has moved or doesn&apos;t exist. Let&apos;s get you back to
          the party.
        </p>
        <div className="not-found-actions reveal">
          <Link href="/" className="btn btn-plum">
            Back to home
          </Link>
          <Link href="/services" className="text-link">
            Our services →
          </Link>
        </div>
      </div>
    </section>
  );
}
