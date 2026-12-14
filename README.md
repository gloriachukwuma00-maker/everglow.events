# Everglow Events — website

Next.js site for **Everglow Events**, an event planner and decorator in Lagos & Abuja
(Instagram [@everglow.events_](https://www.instagram.com/everglow.events_)).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All words, links, services and photo paths live in **`src/content/site.ts`**.

- **Contact & socials:** `site` object at the top (WhatsApp, phone, Instagram, TikTok, X).
  `email` and `founder` are hidden while empty.
- **Services:** `services` — the five core services, wording from Everglow's own
  "Our Services" carousel.
- **Occasions:** `occasions` — the "Intimate to grand" band.
- **Reels ("Our work"):** `videos` — Instagram reel embeds with a poster photo each.
- **Reviews:** `testimonials` — empty for now, so the section is hidden. Add real reviews
  from the Instagram "Reviews" highlight and it appears on the home page.
- **Custom domain:** set `site.domain` once one is bought.
- **Photos:** `public/images/work/` (taken from Everglow's Instagram). Logo in
  `public/images/logo-purple.png` and `logo-light.png`.

## Pages

| Route       | What's there                                                        |
| ----------- | ------------------------------------------------------------------- |
| `/`         | Hero, intro, 5 services, occasions, how it works, reels, Instagram  |
| `/about`    | Story, values, stats                                                |
| `/services` | All five services in detail + occasions + process                   |
| `/contact`  | Contact details + enquiry form (opens WhatsApp with the message)    |
| `/privacy`  | Privacy policy                                                      |

Styling: `src/app/globals.css` — the lavender/lilac palette is defined as CSS variables at the top.
