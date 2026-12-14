import Image from "next/image";
import Link from "next/link";
import { occasions } from "@/content/site";

/** Deep-plum band listing the occasions Everglow plans, from intimate to grand. */
export default function Occasions() {
  return (
    <section className="occasions" aria-labelledby="occasions-title">
      <div className="container occasions-inner">
        <div className="occasions-media reveal">
          <Image src={occasions.image} alt={occasions.imageAlt} fill sizes="(max-width: 860px) 100vw, 480px" />
        </div>
        <div className="reveal">
          <span className="kicker">{occasions.kicker}</span>
          <h2 id="occasions-title" className="display-lg occasions-title">
            {occasions.title.map((line) => (
              <span key={line} className="line">
                {line}
              </span>
            ))}
          </h2>
          <p className="occasions-body">{occasions.body}</p>
          <div className="occasion-groups">
            {occasions.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/contact#enquire" className="btn btn-lilac">
            Tell us your occasion
          </Link>
        </div>
      </div>
    </section>
  );
}
