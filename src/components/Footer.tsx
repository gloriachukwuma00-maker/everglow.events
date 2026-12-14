import Image from "next/image";
import Link from "next/link";
import { footer, site } from "@/content/site";
import Year from "./Year";
import { whatsappLink } from "@/lib/url";
import { WhatsAppIcon } from "./WhatsApp";

const icons = {
  Instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  TikTok: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
    </svg>
  ),
  X: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

export default function Footer() {
  const socials = [
    { label: "Instagram" as const, href: site.instagram },
    { label: "TikTok" as const, href: site.tiktok },
    { label: "X" as const, href: site.x },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Image
              className="footer-logo"
              src="/images/logo-light.png"
              alt={site.name}
              width={599}
              height={338}
            />
            <p className="footer-by">Event planner & decorator · {site.location}</p>
            <p>{site.tagline}</p>
          </div>
          {footer.groups.map((g) => (
            <div key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-social">
          <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noreferrer" className="footer-wa">
            <WhatsAppIcon size={18} />
            Chat on WhatsApp · {site.phone}
          </a>
          <div className="socials">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="handle">
              {site.instagramHandle}
            </a>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                {icons[s.label]}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-legal">
          <span>
            © <Year /> {site.name}. All rights reserved.
          </span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <a href="#top">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
