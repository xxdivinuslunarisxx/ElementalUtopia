import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/LogoMark";
import { BOOKING_AVAILABILITY } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Our Logo",

  description:
    "The story behind the Elemental Utopia logo: four classical elements around a central sun, describing both what goes into every cup and how the counter welcomes people.",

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
  cup: string[];
  counter: string;
}[] = [
  {
    key: "earth",
    name: "Earth",
    theme: "Origin and foundation",
    keywords: ["Origin", "Soil", "Roasted bean", "Recipe"],
    cup: [
      "Every coffee starts in the ground. Altitude, soil and climate decide what a bean can become long before it reaches the stall, and the roast sets that potential in place.",
      "Earth is also the recipe itself: the dose, the grind and the ratio that everything else in the cup is built on.",
    ],
    counter:
      "For the person walking up, Earth is the moment of standing still. The day keeps moving around you, and a few minutes at the counter, waiting for a drink made with care, is a small piece of solid ground.",
  },
  {
    key: "water",
    name: "Water",
    theme: "Extraction and flow",
    keywords: ["98% of the cup", "Extraction", "Chemistry", "Balance"],
    cup: [
      "Water makes up around 98% of the cup, so it is never an afterthought. Its minerals, temperature and flow through the coffee decide what is drawn out of the grounds and what is left behind.",
      "Pull too little and the cup tastes sharp; pull too much and it turns bitter. Balance is the job, shot after shot.",
    ],
    counter:
      "Water is also what moves easily between people. A drink in hand gives a reason to linger, to ask a question, or to talk to the person next to you in the queue. Conversation at the stall is meant to flow the same way the shot does.",
  },
  {
    key: "fire",
    name: "Fire",
    theme: "Heat and transformation",
    keywords: ["Heat", "Pressure", "Roast", "Momentum"],
    cup: [
      "Roasting turns a raw green seed, hard and grassy, into something with sweetness and depth. Without that heat, there is no flavour to extract.",
      "At the stall, heat and pressure finish the work: a controlled temperature and steady pressure turn ground coffee into espresso, and careful steaming gives milk a smooth, glossy texture.",
    ],
    counter:
      "Fire is the spark people bring with them: the start of a working morning, the focus before a deadline, the buzz of an event in full swing. The aim is to match that momentum with a drink that is ready when it is needed, without cutting corners.",
  },
  {
    key: "air",
    name: "Air",
    theme: "Aroma and atmosphere",
    keywords: ["Aroma", "Steam", "Lightness", "Atmosphere"],
    cup: [
      "Much of what we taste, we actually smell. Aroma is the first thing to reach you, rising with the steam before the cup is even handed over.",
      "Air is lightness too: the fine texture of well-steamed milk and a clean, clear finish.",
    ],
    counter:
      "Around the stall, Air is the atmosphere: room to step away between meetings or out of a crowd and take a clear breath. Nothing at the counter is rushed, and nobody is hurried along.",
  },
];

export default function LogoPage() {
  return (
    <div className="lgPage">
      {/* Opening */}
      <section className="lgHero">
        <div className="lgHeroMark">
          <LogoMark priority className="lgHeroLogo" />
        </div>
        <div className="lgHeroText">
          <span className="homeSectionEyebrow">Our Logo</span>
          <h1>Four Elements, One Centre</h1>
          <p className="lgLead">
            The Elemental Utopia mark places the four classical elements around
            a sun at its centre.
          </p>
          <p>
            It began as a way of describing what goes into every cup: the bean,
            the water, the heat and the aroma, each one needing the others. Over
            time it has come to describe something just as important: the way
            the counter runs, and the way people are welcomed to it.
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

      {/* Two layers */}
      <section className="lgSection">
        <div className="sectionHeader">
          <span className="homeSectionEyebrow">Two Ways to Read It</span>
          <h2>In the Cup, and at the Counter</h2>
        </div>
        <div className="lgLayers">
          <article className="lgLayer">
            <h3>In the cup</h3>
            <p>
              Every drink depends on all four: the bean and where it was grown,
              the water it is brewed with, the heat that roasts and extracts it,
              and the aroma that reaches you first. When one falls out of step,
              the whole cup falls out of balance.
            </p>
          </article>
          <article className="lgLayer">
            <h3>At the counter</h3>
            <p>
              The same four show up in the people who walk up. Some arrive in a
              hurry, some want to talk, and some just want to stand still for a
              minute. The coffee stall is set up to make room for all of them.
            </p>
          </article>
        </div>
      </section>

      {/* The four elements */}
      <section className="lgSection" aria-labelledby="lg-elements-heading">
        <div className="sectionHeader">
          <span className="homeSectionEyebrow">The Four Elements</span>
          <h2 id="lg-elements-heading">What Each One Stands For</h2>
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
                <div className="lgElementCol">
                  <h4>In the cup</h4>
                  {element.cup.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
                <div className="lgElementCol lgElementCounter">
                  <h4>At the counter</h4>
                  <p>{element.counter}</p>
                </div>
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
          <h2 id="lg-sun-heading">Common Ground</h2>
          <p className="lgSunLead">
            At the centre of the mark sits the sun. It belongs to none of the four
            elements. It is the point they are arranged around, and the reason
            they hold together.
          </p>
          <p>
            Everyone arrives at the counter from somewhere different: a different
            background, a different pace, a different kind of day. Some are
            rushing between meetings, some are slowing down for the weekend, and
            some are there for the conversation as much as the coffee.
          </p>
          <p>
            The sun is Elemental Utopia itself: a welcoming common ground where
            those different paces meet, ease off for a moment, and come back into
            balance over a carefully made cup.
          </p>
          <p className="lgSunLine">Four elements in the cup. One counter where everyone meets.</p>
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
