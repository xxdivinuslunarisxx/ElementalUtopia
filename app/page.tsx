import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import Image from "next/image";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import {
  BOOKING_AVAILABILITY,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: { absolute: "Mobile Specialty Coffee Pop-Ups in West London | Elemental Utopia" },

  description:
    "Founder-operated specialty coffee pop-ups across West London for workplaces, events and communities. Science-led coffee, careful extraction and genuinely great-tasting coffee.",

  alternates: {
    canonical: "https://elementalutopia.com",
  },

  openGraph: {
    title: "Elemental Utopia",
    description:
      "Mobile specialty coffee experiences across West London.",
    url: "https://elementalutopia.com",
    siteName: "Elemental Utopia",
    type: "website",
  },
};

const focusAreas = [
  {
    title: "Extraction first",
    body: "Every drink starts with dialling in: grind, dose, yield, time, and taste all matter before the cup reaches someone."
  },
  {
    title: "Built to move",
    body: "The setup is portable by design, so the coffee can show up in different spaces without treating quality as optional."
  },
  {
    title: "Flavour led",
    body: "The aim is clarity, sweetness, and depth - the kind of cup that makes familiar coffee feel newly discovered."
  }
];

const galleryPhotos = [
  {
    src: "/images/gallery/stall-market-front.jpg",
    alt: "The Elemental Utopia coffee stall set up with lights, menu board and marble-effect counter",
    caption: "The stall, set up and ready to serve",
    width: 1217,
    height: 1600,
    className: "galleryTall",
  },
  {
    src: "/images/gallery/stall-market-jane.jpg",
    alt: "Jane behind the Elemental Utopia coffee stall under its branded gazebo at a winter market",
    caption: "Winter market pop-up, December 2026",
    width: 1408,
    height: 1056,
    className: "galleryWide",
  },
  {
    src: "/images/gallery/latte-art-leaf.jpg",
    alt: "A clean leaf latte art pour in a compostable cup",
    caption: "Latte art in a compostable cup",
    width: 1586,
    height: 1600,
    className: "galleryTall",
  },
];

const bookingInfo = [
  {
    title: "Fully battery powered",
    body: "The coffee stall runs on its own battery and has a compact footprint, so it fits into most indoor and outdoor spaces. A standard socket nearby is welcome as a backup.",
  },
  {
    title: "The menu",
    body: "Specialty espresso-based drinks and loose-leaf teas, with oat milk available for every drink.",
  },
  {
    title: "Where",
    body: "Based in West London, covering Brentford and the surrounding areas. Happy to travel further for the right event.",
  },
  {
    title: "Hire options",
    body: "A call-out where guests pay as they go, or pre-paid private hire where your guests' drinks are covered. Pricing on request.",
  },
];

const bookingSteps = [
  { title: "Send an enquiry", body: "Share your date, location and rough guest numbers." },
  { title: "Get a tailored quote", body: "I'll confirm availability and send a clear quote for your event." },
  { title: "Confirm your date", body: "Once agreed, your date is reserved and I'll arrive, set up and pack down." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="homeSection">
        <div className="homebigbox">
          <div className="homevisualbox">
            <LogoMark priority className="homeLogo" />
          </div>
          <div className="hometextbox">
            <h1>
              Elemental Utopia
            </h1>
            <p className="heroSubtitle">
              Mobile Specialty Coffee Experiences for Workplaces, Events & Communities
            </p>
            <p>           
              Founder-operated specialty coffee pop-ups across West London,
              combining coffee science, careful extraction and genuinely
              great-tasting coffee.
            </p>
            <p className="heroAvailability">
              <span className="availabilityDot" aria-hidden="true" />
              {BOOKING_AVAILABILITY}
            </p>
            <div className="buttonRow">
              <a
                className="button buttonPrimary"
                href="#enquire"
              >
                Book the Stall
              </a>
              <Link
                className="button buttonSecondary"
                href="/menu"
              >
                View Drinks
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="homeSection">

        
        <div className="sectionHeader founderHeader">
          <h2>
            Meet The Founder
          </h2>
        </div>


        <article className="homeFounder">
          <Image
              src="/images/Test trading/Behind stall.jpg"
              alt="Behind the Elemental Utopia coffee stall"
              width={1200}
              height={800}
          />

          <div className="homeFounderText">
            <p>
                Hi, I'm Jane, the founder of Elemental Utopia.
            </p>

            <p>
                Elemental Utopia began with a simple question: why does
                coffee have to be something people simply tolerate?
            </p>

            <p>
                I wanted to create an experience that showed people another
                side of coffee — one where sweetness, balance, and complexity
                are naturally present within the bean.
            </p>

            <p>
                Through learning, tasting, experimentation, and developing
                my own approach to preparation, I discovered how much a
                coffee can change when every detail is carefully considered.
            </p>
          </div>
        </article>
      </section>



      {/* Stall & latte art gallery */}
      <section className="homeSection" aria-labelledby="gallery-heading">
        <div className="contentBand">
          <div className="sectionHeader">
            <span className="homeSectionEyebrow">
              The Stall
            </span>
            <h2 id="gallery-heading">
              A Look Behind the Counter
            </h2>
            <p>
              The Elemental Utopia coffee stall at recent markets and pop-ups.
            </p>
          </div>

          <div className="stallGallery">
            {galleryPhotos.map((photo) => (
              <figure className={`stallGalleryItem ${photo.className}`} key={photo.src}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 800px) 100vw, 60vw"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>

          <p className="stallGalleryMore">
            More from the stall on Instagram:{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @{INSTAGRAM_HANDLE}
            </a>
          </p>
        </div>
      </section>

      {/* Upcoming Event */}
      <section className="homeSection">

        <div className="elementalEvent">

          <Link
            className="homeEvent"
            href="/booking"
          >

            <div className="homeEventContent">

              <p className="homeEventLabel">
                Now Booking
              </p>

              <h2>
                Specialty Coffee
                <br />
                Pop-Ups
              </h2>

              <p className="homeEventDescription">
                Bring Elemental Utopia to your workplace,
                event, or community. Specialty coffee,
                experiments, and conversations.
              </p>

              <div className="homeEventDetails">

                <span>
                  West London
                </span>

                <span>
                  Events & Private Bookings
                </span>

              </div>

              <p className="homeEventLink">
                Enquire →
              </p>

            </div>

          </Link>

        </div>

      </section>
      {/* Services */}
      <section className="homeSection">

        <div className="contentBand servicesPreview">

          <div className="sectionHeader">

            <span className="homeSectionEyebrow">
              What We Do
            </span>

            <h2>
              Specialty Coffee, Wherever People Gather
            </h2>

            <p>
              Elemental Utopia brings a mobile specialty coffee experience
              to workplaces, events, communities and pop-ups across West
              London — and we're happy to travel further for the right event.
            </p>

          </div>

          <div className="servicesPreviewGrid">

            <article className="servicesPreviewCard">
              <h3>
                Workplace Coffee
              </h3>

              <p>
                Specialty coffee brought directly to your workplace for
                team mornings, staff events, client hospitality and more.
              </p>
            </article>
            <br />

            <article className="servicesPreviewCard">
              <h3>
                Events & Hospitality
              </h3>

              <p>
                A mobile coffee service for launches, networking events,
                corporate gatherings and special occasions.
              </p>
            </article>
            <br />

            <article className="servicesPreviewCard">
              <h3>
                Private & Community Events
              </h3>

              <p>
                Thoughtful specialty coffee for local gatherings, private
                celebrations and community events.
              </p>
            </article>
            <br />

            <article className="servicesPreviewCard">
              <h3>
                Markets & Pop-Ups
              </h3>

              <p>
                A compact mobile setup designed to bring specialty coffee
                to markets, public spaces and pop-up events.
              </p>
            </article>
          <br />
          </div>

          <div className="servicesPreviewAction">

            <Link
              href="/services"
              className="button buttonSecondary servicesPreviewButton"
            >
              Explore Our Services →
            </Link>

          </div>

        </div>

      </section>
      {/* Brand Philosophy */}
      <section className="homeSection">
        <div className="contentBand">
          <div className="sectionHeader">
            <h2>
              Coffee Beyond Routine
            </h2>
            <p>
              Elemental Utopia treats coffee as craft, science,
              and a moment worth noticing.
            </p>
          </div>

          <div className="featureGrid">
            {focusAreas.map((area) => (
              <article
                className="featureCard"
                key={area.title}
              >
                <h3>
                  {area.title}
                </h3>
                <p>
                  {area.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section className="homeSection" aria-labelledby="booking-info-heading">
        <div className="contentBand">
          <div className="sectionHeader">
            <span className="homeSectionEyebrow">
              Booking Info
            </span>
            <h2 id="booking-info-heading">
              How Booking Works
            </h2>
            <p>
              {BOOKING_AVAILABILITY}.
            </p>
          </div>

          <div className="bookingInfoGrid">
            {bookingInfo.map((item) => (
              <article className="bookingInfoCard" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <ol className="bookingStepList">
            {bookingSteps.map((step, index) => (
              <li key={step.title}>
                <span className="bookingStepNumber" aria-hidden="true">{index + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Enquiry */}
      <section className="homeSection enquireSection" id="enquire" aria-labelledby="enquire-heading">
        <div className="contentBand enquireBand">
          <div className="enquireIntro">
            <span className="homeSectionEyebrow">
              Enquire to Book
            </span>
            <h2 id="enquire-heading">
              Bring the Coffee Stall to Your Event
            </h2>
            <p>
              Taking bookings from late January / February 2027 onwards.
              Send the form, or get in touch directly, whichever is easiest.
            </p>

            <div className="enquireDirect">
              <a className="button buttonPrimary" href={CONTACT_MAILTO}>
                Email {CONTACT_EMAIL}
              </a>
              <a className="button buttonSecondary" href={CONTACT_PHONE_TEL}>
                Call {CONTACT_PHONE_DISPLAY}
              </a>
            </div>

            <p className="enquireNote">
              Pricing on request. Every quote is tailored to your event.
            </p>
          </div>

          <EnquiryForm />
        </div>
      </section>
    </div>
  );
}