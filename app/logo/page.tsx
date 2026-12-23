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

const legend: { key: ElementKey | "sun"; name: string; position: string }[] = [
  { key: "air", name: "Air", position: "Top" },
  { key: "fire", name: "Fire", position: "Right" },
  { key: "water", name: "Water", position: "Bottom" },
  { key: "earth", name: "Earth", position: "Left" },
  { key: "sun", name: "The Sun", position: "Centre" },
];

const elements: {
  key: ElementKey;
  name: string;
  theme: string;
  keywords: string[];
  body: string[];
  balance: string;
}[] = [
  {
    key: "earth",
    name: "Earth",
    theme: "Substance, origin and weight",
    keywords: ["Origin", "Soil", "Roasted bean", "Weight"],
    body: [
      "Earth is substance, origin and weight. It begins in the soil and landscape that grew the coffee, and it stays present in the dense roasted bean, in the packed bed of ground coffee that holds its shape as water moves through it, and in the solid warmth of the cup in your hands.",
      "That same steadiness is the calm, reliable footing of the coffee stall itself: somewhere to pause, set the day down for a moment, and stand on something solid.",
    ],
    balance:
      "Without enough Earth, everything feels hollow and rushed; with too much, things grow heavy and stall. Held in balance, it is what makes a drink, and a pause in the middle of a busy day, feel real and grounding.",
  },
  {
    key: "water",
    name: "Water",
    theme: "Cohesion and flow",
    keywords: ["Extraction", "Flow", "Sweetness", "Connection"],
    body: [
      "Water is cohesion and flow. It is the medium that draws flavour out of ground coffee and brings separate notes together into one cohesive, balanced drink. Water that is well balanced itself lets the sweetness come through cleanly rather than dulling it, so the cup tastes whole rather than flat or harsh.",
      "It is the same quiet ease that lets people soften and connect across the counter, where a few unhurried words can be as welcome as the drink.",
    ],
    balance:
      "Too much Water washes things thin; too little leaves everything sharp and unblended. In balance, it turns separate parts into something whole and comforting.",
  },
  {
    key: "fire",
    name: "Fire",
    theme: "Heat and transformation",
    keywords: ["Roast", "Heat", "Pressure", "Transformation"],
    body: [
      "Fire is heat and transformation. It is the force that roasts a raw green seed awake, turning something hard and grassy into something with sweetness and depth, and there would be nothing worth drawing out of the bean without it.",
      "At the stall, brewing heat and pressure shaped through the shot drive water through the coffee to unlock that sweetness, bringing focused drive to the work behind the counter and a clean lift to the first sip.",
    ],
    balance:
      "Unchecked, Fire scorches and turns bitter; held back too far, it leaves things flat and unfinished. Directed with care, it is the spark that brings the whole experience to life.",
  },
  {
    key: "air",
    name: "Air",
    theme: "Precision, aroma and dialogue",
    keywords: ["Precision", "Recipe", "Aroma", "Conversation"],
    body: [
      "Air is precision, aroma and dialogue. It lives in the careful judgement behind every recipe, every ratio and every small adjustment made through the day, the decisions that keep each cup true to the one before it.",
      "It is there too in the aroma rising off the cup, which carries so much of what we actually taste, and in the attentive conversation happening across the counter.",
    ],
    balance:
      "Too much Air without substance is just noise and theory; too little leaves the craft careless and dull. In balance, it keeps both the coffee and the exchange clear, perceptive and alive.",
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

      {/* Legend */}
      <section className="lgLegendWrap" aria-label="Where each element sits in the logo">
        <ol className="lgLegend">
          {legend.map((item) => (
            <li key={item.key} className={`lgLegendItem lg-${item.key}`}>
              <ElementIcon name={item.key} />
              <span className="lgLegendName">{item.name}</span>
              <span className="lgLegendPos">{item.position}</span>
            </li>
          ))}
        </ol>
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
                <p className="lgElementBalance">{element.balance}</p>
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
          <h2 id="lg-sun-heading">The Sun, the Reconciler</h2>
          <p className="lgSunLead">
            Left on their own, these four forces pull against each other: heat
            against flow, weight against lightness. The sun sits at the centre of
            the mark as the reconciler, holding them in harmony without
            flattening what makes each one distinct.
          </p>
          <p>
            It is the exact point where a cup lands in balance: where sweetness,
            brightness, body and aroma settle into one another and nothing
            stands out more than it should.
          </p>
          <p>
            It is also what Elemental Utopia aims to be as a coffee stall:
            welcoming common ground, where people arriving from every
            background, mood and pace are met cleanly as they are, and walk away
            feeling a little more centred.
          </p>
          <p className="lgSunLine">Four forces, held in balance. One centre where they meet.</p>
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
