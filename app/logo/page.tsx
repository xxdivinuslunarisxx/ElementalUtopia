import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/LogoMark";
import { BOOKING_AVAILABILITY } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Our Logo",

  description:
    "The story behind the Elemental Utopia logo: four classical elements around a central sun, a map of the balance behind every cup and behind the way the coffee stall welcomes people.",

  alternates: {
    canonical: "https://elementalutopia.com/logo",
  },
};

type ElementKey = "earth" | "water" | "fire" | "air";

// Simple line marks matching the triangles in the logo.
const ICONS: Record<ElementKey | "sun", ReactNode> = {
  air: (
    <>
      <path d="M12 3.5 21 19.5H3Z" />
      <path d="M6.6 13.2h10.8" />
    </>
  ),
  fire: <path d="M12 3.5 21 19.5H3Z" />,
  water: <path d="M12 20.5 21 4.5H3Z" />,
  earth: (
    <>
      <path d="M12 20.5 21 4.5H3Z" />
      <path d="M6.6 10.8h10.8" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
    </>
  ),
};

function ElementIcon({ name }: { name: ElementKey | "sun" }) {
  return (
    <svg
      className="lgIcon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const elements: {
  key: ElementKey;
  name: string;
  theme: string;
  keywords: string[];
  body: string[];
  balance?: string;
}[] = [
  {
    key: "earth",
    name: "Earth",
    theme: "Substance, origin and weight",
    keywords: ["Origin", "Soil", "Roasted bean", "Weight"],
    body: [
      "It begins in the soil and landscape where the coffee is grown, and stays present in the dense roasted bean, the packed bed of ground coffee in the basket, and the solid warmth of the cup in your hands.",
      "That same steadiness is what gives the coffee stall its footing — somewhere reliable to pause, set the day down for a minute, and get a cup built on real ingredients.",
    ],
  },
  {
    key: "water",
    name: "Water",
    theme: "Cohesion and flow",
    keywords: ["Extraction", "Flow", "Sweetness", "Connection"],
    body: [
      "Water is the medium that draws flavour out of ground coffee and brings separate notes together into one cohesive, balanced cup. Well-balanced water lets sweetness come through cleanly instead of dulling it.",
      "At the stall, it is that same easy flow across the counter — unhurried, welcoming, and never stiff.",
    ],
  },
  {
    key: "fire",
    name: "Fire",
    theme: "Heat and transformation",
    keywords: ["Roast", "Heat", "Pressure", "Transformation"],
    body: [
      "Fire is what transforms a raw green coffee seed into a roasted bean with sweetness and character. Commodity coffee is routinely roasted darker and longer so every batch tastes the same; specialty roasting holds heat with far more care so the coffee still tastes of where it came from.",
      "Behind the counter, brewing heat and pressure shaped through the shot carry that sweetness straight into the cup.",
    ],
    balance:
      "Unchecked, Fire scorches and turns bitter; held back too far, it leaves a coffee flat and unfinished. Directed with care, it is what brings the whole cup to life.",
  },
  {
    key: "air",
    name: "Air",
    theme: "Precision, aroma and craft",
    keywords: ["Precision", "Dialling in", "Aroma", "Conversation"],
    body: [
      "Air is precision — dialling in the grind, the recipe and the small adjustments through the day so every cup lands right by taste rather than guesswork.",
      "It is there too in the aroma rising off the cup, which carries so much of what you actually taste, and in the easy conversation across the counter.",
    ],
  },
];

export default function LogoPage() {
  return (
    <div className="lgPage">
      {/* Opening: balance under tension */}
      <section className="lgHero">
        <div className="lgHeroMark">
          <LogoMark priority className="lgHeroLogo" />
        </div>
        <div className="lgHeroText">
          <span className="homeSectionEyebrow">Our Logo</span>
          <h1>Four Elements, One Centre</h1>
          <p className="lgLead">
            The Elemental Utopia mark is not decorative symbolism. It is a map
            of balance.
          </p>
          <p>
            Great coffee, and a welcoming coffee stall, never come from pushing
            one loud note to the front. They come from holding opposing forces
            in proportion: heat and flow, weight and lightness, precision and
            warmth.
          </p>
          <p>
            Each element in the mark is a single principle, running straight
            through the bean, the craft behind the counter, and the moment a cup
            changes hands.
          </p>
        </div>
      </section>

      {/* The four elements */}
      <section className="lgSection" aria-labelledby="lg-elements-heading">
        <div className="sectionHeader">
          <span className="homeSectionEyebrow">The Four Elements</span>
          <h2 id="lg-elements-heading">One Principle, Running Through Everything</h2>
        </div>

        <div className="lgElements">
          {elements.map((element, index) => (
            <article key={element.key} className={`lgElement lg-${element.key}`}>
              <header className="lgElementHead">
                <span className="lgElementBadge">
                  <ElementIcon name={element.key} />
                </span>
                <div>
                  <span className="lgElementIndex">0{index + 1}</span>
                  <h3>{element.name}</h3>
                  <p className="lgElementTheme">{element.theme}</p>
                </div>
              </header>

              <ul className="lgKeywords" aria-label={`${element.name} keywords`}>
                {element.keywords.map((word) => (
                  <li key={word}>{word}</li>
                ))}
              </ul>

              <div className="lgElementBody">
                <div className="lgElementProse">
                  {element.body.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
                {element.balance && (
                  <p className="lgElementBalance">{element.balance}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* The Sun */}
      <section className="lgSun" aria-labelledby="lg-sun-heading">
        <div className="lgSunInner">
          <span className="lgSunIcon">
            <ElementIcon name="sun" />
          </span>
          <span className="homeSectionEyebrow">The Centre</span>
          <h2 id="lg-sun-heading">The Sun</h2>
          <p className="lgSunLead">
            Left on their own, these four elements pull in different directions
            — heat against flow, weight against lightness. The sun sits at the
            centre of the mark as the point where they meet and balance out,
            without any one overpowering the rest.
          </p>
          <p>
            In the cup, it is where sweetness, brightness, body and aroma settle
            into one another and nothing stands out more than it should. At the
            stall, it is welcoming common ground — a place where people from
            every background, mood and pace are met as they are, and walk away
            with a great cup and a better moment in their day.
          </p>
        </div>
      </section>

      {/* Closing */}
      <section className="lgCta">
        <h2>Come and Find the Stall</h2>
        <p>{BOOKING_AVAILABILITY}.</p>
        <div className="buttonRow lgCtaButtons">
          <Link className="button buttonPrimary" href="/#enquire">
            Book the Stall
          </Link>
          <Link className="button buttonSecondary" href="/menu">
            View the Menu
          </Link>
        </div>
      </section>
    </div>
  );
}
