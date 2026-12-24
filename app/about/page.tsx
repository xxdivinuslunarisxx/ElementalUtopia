import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { BOOKING_AVAILABILITY } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Our Story",

  description:
    "How Elemental Utopia started, how the portable coffee stall was built from scratch, and the balance of craft, warmth and people behind every cup.",

  alternates: {
    canonical: "https://elementalutopia.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="narrativePage">
      <section className="pageHero">
        <h1>Our Story</h1>
        <p>
          Elemental Utopia began in October 2023 on holiday, after one video
          about coffee sparked a question: why does most everyday coffee taste
          so flat?
        </p>
      </section>

      <section className="storyGrid">
        <article className="storyBlock">
          <h2>How It Started</h2>
          <p>
            At first it was not a business plan, just curiosity. A small home
            espresso machine and a hand grinder led into specialty coffee, and
            the gap between everyday commodity coffee and thoughtfully roasted
            beans was huge.
          </p>
          <p>
            One cup in particular, unexpectedly bright and sweet like berries,
            changed how I thought about what coffee could actually taste like.
          </p>
        </article>

        <article className="storyBlock">
          <h2>Built From Scratch</h2>
          <p>
            Rather than waiting for a fixed shop, I built a portable coffee
            stall from the ground up — timber, fittings, pump, sink and finish —
            so good coffee is not limited by postcode or venue.
          </p>
          <p>
            Whether it is a private gathering, a market or a community event,
            the counter brings the same care wherever it sets up.
          </p>
        </article>
      </section>

      <section className="contentBand storyBand">
        <div>
          <h2>Balance, Craft and People</h2>
          <p>
            Great coffee should not feel bitter, rushed or pretentious. Every
            cup is dialled in for sweetness, clarity and balance, using beans
            sourced with care for the people and land behind them.
          </p>
          <p>
            The same standard holds behind the counter: a calm, respectful,
            sensory-aware way of working where people are treated well and
            welcome as they are.
          </p>
          <p>
            That same idea of balance — holding craft, warmth and precision
            together — is what sits behind{" "}
            <Link href="/logo">our logo and the four elements</Link>.
          </p>
        </div>
        <LogoMark className="storyLogo" />
      </section>

      <section className="lgCta">
        <h2>Bring the Stall to Your Event</h2>
        <p>{BOOKING_AVAILABILITY}.</p>
        <div className="buttonRow lgCtaButtons">
          <Link className="button buttonPrimary" href="/#enquire">
            Book the Stall
          </Link>
          <Link className="button buttonSecondary" href="/logo">
            Read About Our Logo
          </Link>
        </div>
      </section>
    </div>
  );
}
