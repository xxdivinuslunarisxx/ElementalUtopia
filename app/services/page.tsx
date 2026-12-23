import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_AVAILABILITY } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Coffee Stall Services for Events & Workplaces",
  description:
    "Founder-operated specialty coffee stall for workplaces, corporate events, private and community gatherings, markets and pop-ups across West London.",
  alternates: {
    canonical: "https://elementalutopia.com/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="servicesPage">
      {/* HERO */}
      <header className="servicesHero">
        <div className="servicesBadge">
          <span>Services</span>
          <span>West London</span>
        </div>

        <h1>Specialty Coffee Stall for Events, Workplaces &amp; Communities</h1>

        <p className="servicesHeroText">
          Elemental Utopia is a founder-operated specialty coffee stall serving
          West London. I bring thoughtfully roasted espresso drinks and
          loose-leaf teas directly to workplaces, events, markets and community
          gatherings, dialled in for sweetness, clarity and balance.
        </p>

        <Link href="/#enquire" className="servicesButton">
          Enquire to Book
        </Link>
      </header>

      {/* SERVICES */}
      <section className="servicesSection">
        <div className="servicesSectionHeading">
          <span className="servicesEyebrow">What we offer</span>
          <h2>Specialty coffee, wherever people gather.</h2>
          <p>
            A flexible, self-contained coffee stall for workplaces, events,
            communities and pop-ups across West London.
          </p>
        </div>

        <div className="servicesGrid">
          <article className="serviceCard">
            <span className="serviceNumber">01</span>
            <h3>Workplace Coffee</h3>
            <p>
              Give your team something better than the usual office coffee.
            </p>
            <p>
              I bring the coffee stall directly to offices and studios across
              West London — ideal for team mornings, staff appreciation days,
              launches and client hospitality.
            </p>
          </article>

          <article className="serviceCard">
            <span className="serviceNumber">02</span>
            <h3>Events &amp; Corporate Hospitality</h3>
            <p>
              Coffee can be more than something people grab on the way past.
            </p>
            <p>
              For conferences, open days, networking sessions and brand events,
              the counter fits naturally into your space and gives guests a
              welcoming reason to stop and talk.
            </p>
          </article>

          <article className="serviceCard">
            <span className="serviceNumber">03</span>
            <h3>Private &amp; Community Events</h3>
            <p>
              From neighbourhood gatherings to private celebrations, great
              coffee brings people together.
            </p>
            <p>
              Community rates are available for charities and non-profit
              organisations — just mention it when you send your enquiry.
            </p>
          </article>

          <article className="serviceCard">
            <span className="serviceNumber">04</span>
            <h3>Markets &amp; Pop-Ups</h3>
            <p>
              Built from scratch to travel cleanly and set up smoothly.
            </p>
            <p>
              The compact counter operates at local markets, fairs and
              community spaces, bringing café-grade specialty coffee without
              needing a permanent shop.
            </p>
          </article>
        </div>
      </section>

      {/* DIFFERENCE */}
      <section className="servicesSection servicesDifference">
        <div className="servicesSectionHeading">
          <span className="servicesEyebrow">The Elemental Utopia approach</span>
          <h2>What makes us different?</h2>
        </div>

        <div className="servicesFeatureGrid">
          <article className="servicesFeature">
            <span className="serviceFeatureIcon">01</span>
            <h3>Dialled in by taste, all day</h3>
            <p>
              Coffee shifts as the day goes on. Rather than locking in one
              settings sheet and hoping for the best, I taste and adjust the
              grind and recipe throughout service so every cup lands clean,
              sweet and balanced.
            </p>
          </article>

          <article className="servicesFeature">
            <span className="serviceFeatureIcon">02</span>
            <h3>Built to set up anywhere</h3>
            <p>
              The stall was built from the ground up to adapt to indoor and
              outdoor venues, running cleanly on battery power with a standard
              socket only needed as a backup if available.
            </p>
          </article>

          <article className="servicesFeature">
            <span className="serviceFeatureIcon">03</span>
            <h3>Founder-operated</h3>
            <p>
              Elemental Utopia is run directly by its founder, Jane. The person
              who chooses the beans, builds the menu and dials in the coffee is
              the one welcoming your guests across the counter.
            </p>
          </article>

          <article className="servicesFeature">
            <span className="serviceFeatureIcon">04</span>
            <h3>Inclusive &amp; welcoming hospitality</h3>
            <p>
              Everyone should have something great in their hand — with oat milk
              and Bird &amp; Blend loose-leaf teas alongside espresso, calm
              sensory-aware service, and community rates for charities and
              non-profits.
            </p>
          </article>
        </div>
      </section>

      {/* MENU */}
      <section className="servicesSection servicesMenu">
        <div className="servicesMenuContent">
          <div>
            <span className="servicesEyebrow">The menu</span>
            <h2>What&apos;s on the menu?</h2>
            <p>
              Classic espresso drinks with semi-skimmed or oat milk, plus Bird
              &amp; Blend loose-leaf teas (Great British Cuppa and caffeine-free
              Strawberry Lemonade). Menus can be tailored to suit your event.
            </p>
            <Link href="/menu" className="servicesTextLink">
              View the full menu →
            </Link>
          </div>

          <ul className="servicesDrinkList">
            <li>Espresso</li>
            <li>Americano</li>
            <li>Flat White</li>
            <li>Latte</li>
            <li>Cappuccino</li>
            <li>Loose-Leaf Teas</li>
          </ul>
        </div>
      </section>

      {/* LOCATION */}
      <section className="servicesSection servicesLocation">
        <div className="servicesSectionHeading">
          <span className="servicesEyebrow">Where we operate</span>
          <h2>Based in West London.</h2>
          <p>
            Serving Brentford, Ealing, Chiswick, Richmond, Hammersmith and the
            surrounding area, with wider London events considered on request.
          </p>
        </div>

        <div className="servicesLocationList">
          <span>Brentford</span>
          <span>Ealing</span>
          <span>Chiswick</span>
          <span>Richmond</span>
          <span>Hammersmith</span>
          <span>West London</span>
        </div>
      </section>

      {/* BOOKING */}
      <section className="servicesCTA">
        <div className="servicesCTAContent">
          <span className="servicesEyebrow">Planning an event?</span>
          <h2>Let&apos;s make genuinely good coffee part of it.</h2>
          <p>
            {BOOKING_AVAILABILITY}. Tell me your date, location, approximate
            guest numbers and what you have in mind, and I&apos;ll come back
            with availability and a tailored quote.
          </p>
          <Link href="/#enquire" className="servicesButton">
            Send an Enquiry
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="servicesSection servicesFAQ">
        <div className="servicesSectionHeading">
          <span className="servicesEyebrow">Questions</span>
          <h2>Frequently asked questions</h2>
        </div>

        <div className="servicesFAQGrid">
          <article className="servicesFAQItem">
            <h3>What drinks and dietary options do you serve?</h3>
            <p>
              We serve specialty espresso drinks (Espresso, Flat White, Latte,
              Cappuccino and Americano) with semi-skimmed or oat milk, plus
              Bird &amp; Blend loose-leaf teas including a caffeine-free fruit
              infusion.
            </p>
          </article>

          <article className="servicesFAQItem">
            <h3>Do you need electricity or a lot of space?</h3>
            <p>
              The setup is compact and battery-powered for both indoor and
              outdoor spots. If there is a standard plug socket nearby as a
              backup, that is always helpful, and we&apos;ll confirm exact space
              details when you enquire.
            </p>
          </article>

          <article className="servicesFAQItem">
            <h3>How many guests can you serve?</h3>
            <p>
              It depends on your timings, menu and whether it is a steady flow
              or a single rush. Share your approximate guest count and schedule
              and I&apos;ll let you know what works best.
            </p>
          </article>

          <article className="servicesFAQItem">
            <h3>How far do you travel?</h3>
            <p>
              Elemental Utopia is based in Brentford and focuses on West London,
              with wider London events considered depending on location and
              timings.
            </p>
          </article>

          <article className="servicesFAQItem">
            <h3>How do pricing and booking work?</h3>
            <p>
              {BOOKING_AVAILABILITY}. Pricing is tailored to each event, with
              community rates available for charities and non-profits. Send your
              details through the enquiry form for a quote.
            </p>
          </article>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="servicesFinalCTA">
        <h2>Coffee should be part of the experience.</h2>
        <p>
          West London. Founder-operated. Dialled in for balance and warmth.
        </p>
        <Link href="/#enquire" className="servicesButton">
          Book the Stall
        </Link>
      </section>
    </div>
  );
}
