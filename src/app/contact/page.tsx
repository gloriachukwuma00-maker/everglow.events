import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";
import { WhatsAppButton } from "@/components/WhatsApp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Plan your proposal, birthday, wedding or event with ${site.name} in Lagos and Abuja.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker reveal">Contact</span>
          <h1 className="display-xl reveal" style={{ marginTop: 24 }}>
            <span className="line">Let&apos;s start the</span>
            <span className="line">conversation.</span>
          </h1>
          <p className="lead reveal">
            Tell us about your occasion and we&apos;ll come back with ideas, availability and next steps.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div id="enquire" className="container contact-grid">
          <div className="contact-info reveal">
            <span className="kicker">Get in touch</span>
            <dl>
              <div>
                <dt>WhatsApp & calls</dt>
                <dd className="wa-dd">
                  <WhatsAppButton />
                  <a className="wa-number" href={`tel:+${site.whatsapp}`}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              {site.email && (
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
              )}
              <div>
                <dt>Where</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt>Follow</dt>
                <dd className="follow-list">
                  <a href={site.instagram} target="_blank" rel="noreferrer">
                    Instagram {site.instagramHandle}
                  </a>
                  <a href={site.tiktok} target="_blank" rel="noreferrer">
                    TikTok {site.tiktokHandle}
                  </a>
                  <a href={site.x} target="_blank" rel="noreferrer">
                    X {site.xHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
