import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = `${site.name} — event planner and decorator in Lagos & Abuja`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview image shown when the site is shared on WhatsApp, Instagram, X, etc. */
export default async function OpengraphImage() {
  const root = process.cwd();
  const [italic, body, logo, photo] = await Promise.all([
    readFile(join(root, "assets/CormorantGaramond-MediumItalic.ttf")),
    readFile(join(root, "assets/DMSans-Medium.ttf")),
    readFile(join(root, "public/images/logo-light.png")),
    readFile(join(root, "public/images/work/marry-me-arch.jpg")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #3a0f4c 0%, #6e1c84 60%, #9b5cc4 100%)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 56px 56px 72px",
          }}
        >
          <img src={logoSrc} alt="" width={300} height={169} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Cormorant",
                fontStyle: "italic",
                fontSize: 76,
                lineHeight: 1.02,
                color: "#f6e9c8",
              }}
            >
              Unforgettable moments.
            </div>
            <div style={{ marginTop: 22, fontFamily: "DM Sans", fontSize: 26, color: "#e9dcf6" }}>
              Proposals · Birthdays · Weddings · Events
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "DM Sans",
              fontSize: 18,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#cc99fc",
            }}
          >
            Event planner & decorator · Lagos & Abuja
          </div>
        </div>
        <img src={photoSrc} alt="" width={460} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: italic, style: "italic", weight: 500 },
        { name: "DM Sans", data: body, style: "normal", weight: 500 },
      ],
    }
  );
}
