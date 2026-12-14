import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services, steps } from "@/content/site";
import Occasions from "@/components/Occasions";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Consultation, event styling, event planning and project management, event decoration and event coordination in Lagos and Abuja.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker reveal">Services</span>
          <h1 className="display-xl reveal" style={{ marginTop: 24 }}>
            <span className="line">Your moodboard,</span>
            <span className="line">brought to life.</span>
          </h1>
          <p className="lead reveal">
            Take one service or let us carry the whole event. Every booking starts with a
            conversation about you, your people and the moment you want to create.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container class-list">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className="class-row reveal">
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.body}</p>
                <div className="chips">
                  {s.details.map((d) => (
                    <span key={d} className="chip">
                      {d}
                    </span>
                  ))}
                </div>
                <Link href="/contact#enquire" className="text-link">
                  Enquire about {s.title.split(" +")[0]} →
                </Link>
              </div>
              <div className="class-image">
                <Image src={s.image} alt={s.imageAlt} width={800} height={1000} sizes="(max-width: 860px) 100vw, 40vw" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <Occasions />

      <section className="section">
        <div className="container">
          <div className="section-head reveal" style={{ borderBottom: 0, paddingBottom: 0 }}>
            <div>
              <span className="kicker">How it works</span>
              <h2 className="display-lg">
                From idea to <span className="italic">glow</span>
              </h2>
            </div>
            <Link href="/contact#enquire" className="btn btn-plum">
              Book a consultation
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
    </>
  );
}
