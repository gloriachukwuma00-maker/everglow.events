import Image from "next/image";
import Link from "next/link";
import VideoGallery from "@/components/VideoGallery";
import Occasions from "@/components/Occasions";
import {
  cta,
  feature,
  hero,
  instagramPosts,
  intro,
  pillars,
  services,
  site,
  steps,
  testimonials,
  videos,
} from "@/content/site";

export default function Home() {
  return (
    <>
      {/* Hero — portrait photo on deep plum */}
      <section className="hero">
        <div className="hero-photo">
          <Image src={hero.image.src} alt={hero.image.alt} fill preload sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
        <div className="container hero-content">
          <span className="kicker reveal">{hero.eyebrow}</span>
          <h1 className="display-xl reveal" style={{ "--delay": "120ms" } as React.CSSProperties}>
            {hero.title.map((line) => (
              <span key={line} className="line">
                {line}
              </span>
            ))}
          </h1>
          <div className="hero-bottom reveal" style={{ "--delay": "240ms" } as React.CSSProperties}>
            <p>{hero.body}</p>
            <div className="hero-actions">
              <Link href={hero.primary.href} className="btn btn-lilac">
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="text-link">
                {hero.secondary.label} →
              </Link>
            </div>
          </div>
        </div>
        <span className="scroll-cue">Scroll</span>
      </section>

      {/* Intro statement */}
      <section className="section">
        <div className="container intro">
          <span className="kicker reveal">{intro.kicker}</span>
          <div>
            <h2 className="display-md reveal">{intro.statement}</h2>
            <div className="intro-body reveal">
              <p>{intro.body}</p>
              <Link href={intro.link.href} className="text-link">
                {intro.link.label} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="kicker">Services</span>
              <h2 className="display-lg">
                What we <span className="italic">do</span>
              </h2>
            </div>
            <Link href="/services" className="text-link">
              All services →
            </Link>
          </div>
          <div className="card-grid">
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/services#${s.id}`}
                className={`card reveal ${i < 2 ? "card--wide" : ""}`}
                style={{ "--delay": `${(i % 3) * 120}ms` } as React.CSSProperties}
              >
                <div className="card-media">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes={i < 2 ? "(max-width: 600px) 100vw, 50vw" : "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"}
                  />
                  <span className="card-meta">{s.meta}</span>
                </div>
                <span className="card-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions */}
      <Occasions />

      {/* How it works */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal" style={{ borderBottom: 0, paddingBottom: 0 }}>
            <div>
              <span className="kicker">How it works</span>
              <h2 className="display-lg">
                From idea to <span className="italic">glow</span>
              </h2>
            </div>
            <Link href="/contact#enquire" className="text-link">
              Start with a consultation →
            </Link>
          </div>
          <div className="pillars">
            {steps.map((p, i) => (
              <div key={p.title} className="pillar reveal" style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}>
                <span className="num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed feature band */}
      <section className="band">
        <div className="media">
          <Image className="kenburns" src={feature.image} alt="" fill sizes="100vw" />
        </div>
        <div className="container">
          <span className="kicker reveal">{feature.kicker}</span>
          <h2 className="display-lg reveal">{feature.title}</h2>
          <p className="reveal">{feature.body}</p>
        </div>
      </section>

      {/* Our work — reels */}
      <section id="work" className="section video-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="kicker">Our work</span>
              <h2 className="display-lg">
                Moments we&apos;ve <span className="italic">made</span>
              </h2>
            </div>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="text-link">
              More on Instagram →
            </a>
          </div>
          <VideoGallery videos={videos} />
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal" style={{ borderBottom: 0, paddingBottom: 0 }}>
            <div>
              <span className="kicker">The Everglow way</span>
              <h2 className="display-lg">
                Planned with <span className="italic">intention</span>
              </h2>
            </div>
          </div>
          <div className="pillars">
            {pillars.map((p, i) => (
              <div key={p.title} className="pillar reveal" style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}>
                <span className="num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials — only shown once real reviews are added */}
      {testimonials.length > 0 && (
        <section className="section testimonial">
          <div className="container">
            <span className="kicker reveal">Kind words</span>
            <div className="testimonial-grid">
              {testimonials.map((t) => (
                <blockquote key={t.name} className="reveal">
                  <span className="mark" aria-hidden="true">
                    “
                  </span>
                  <p>{t.quote}</p>
                  <footer>
                    {t.name}
                    {t.detail && (
                      <>
                        {" "}
                        · <span>{t.detail}</span>
                      </>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* From Instagram */}
      <section className="section insta">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="kicker">From Instagram</span>
              <h2 className="display-lg">
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  {site.instagramHandle}
                </a>
              </h2>
            </div>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Follow on Instagram
            </a>
          </div>
          <div className="insta-grid">
            {instagramPosts.map((p, i) => (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="insta-tile reveal"
                style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 33vw, 17vw" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta">
        <div className="container cta-inner">
          <div className="reveal">
            <h2 className="display-lg">{cta.title}</h2>
            <p>{cta.body}</p>
          </div>
          <Link href={cta.primary.href} className="btn btn-light reveal">
            {cta.primary.label}
          </Link>
        </div>
      </section>
    </>
  );
}
