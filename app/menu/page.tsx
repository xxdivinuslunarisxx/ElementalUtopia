import type { Metadata } from "next";
import Link from "next/link";

/* =====================================================================
   MENU: edit the drinks offered here.
   ===================================================================== */
const MENU: { coffee: MenuItem[]; teas: TeaItem[] } = {
  coffee: [
    { name: "Espresso" },
    { name: "Flat White" },
    { name: "Latte" },
    { name: "Cappuccino" },
    { name: "Americano" },
  ],
  // Bird & Blend loose-leaf teas (full ingredients as listed by Bird & Blend).
  teas: [
    {
      name: "Great British Cuppa",
      description:
        "A full-bodied, malty blend of Kenyan and Indian Assam black teas.",
      ingredients: "Kenyan black tea, Indian Assam black tea.",
    },
    {
      name: "Strawberry Lemonade",
      description:
        "A bright, caffeine-free fruit infusion of berry, hibiscus and citrus peel.",
      ingredients:
        "Apple pieces (32%), elderberries (32%), hibiscus flowers, blackberry leaves, rosehip, lemon peels (3%), orange peels (1%), sunflower petals, strawberry pieces (1%), natural flavouring, lime pieces (0.5%), flavour.",
    },
  ],
};

type MenuItem = { name: string };
type TeaItem = { name: string; description: string; ingredients: string };

export const metadata: Metadata = {
  title: "Coffee Menu",

  description:
    "Explore the specialty espresso drinks and Bird & Blend loose-leaf teas served at the Elemental Utopia coffee stall.",

  alternates: {
    canonical: "https://elementalutopia.com/menu",
  },
};

export default function MenuPage() {
  return (
    <div className="pageStack">
      <section className="pageHero">
        <div>
          <h1>Menu</h1>
          <p>
            Specialty espresso drinks and Bird &amp; Blend loose-leaf teas,
            dialled in through the day for sweetness, clarity and balance.
          </p>
        </div>
      </section>

      <section className="menuColumns" aria-label="Drinks">
        <div className="menuPanel">
          <h2>Coffee</h2>
          <ul className="priceList">
            {MENU.coffee.map((drink) => (
              <li key={drink.name}>{drink.name}</li>
            ))}
          </ul>
        </div>

        <div className="menuPanel">
          <h2>Loose-Leaf Teas</h2>
          <ul className="teaList">
            {MENU.teas.map((tea) => (
              <li key={tea.name}>
                <strong>{tea.name}</strong>
                <span>{tea.description}</span>
              </li>
            ))}
          </ul>
          <details className="smallNote" style={{ marginTop: "1rem" }}>
            <summary style={{ cursor: "pointer", fontWeight: 600 }}>
              Full tea ingredients &amp; allergens
            </summary>
            <div style={{ marginTop: "0.6rem", display: "grid", gap: "0.5rem" }}>
              {MENU.teas.map((tea) => (
                <p key={tea.name} style={{ margin: 0 }}>
                  <strong>{tea.name}:</strong> {tea.ingredients}
                </p>
              ))}
              <p style={{ margin: 0 }}>
                Teas by Bird &amp; Blend. Packed in an environment that handles
                nuts, so they may contain traces of nuts.
              </p>
            </div>
          </details>
        </div>

        <div className="menuPanel">
          <h2>Milk &amp; Allergens</h2>
          <ul className="plainList">
            <li>Semi-skimmed milk</li>
            <li>Oat milk</li>
          </ul>
          <p className="smallNote">
            All dairy-milk drinks contain dairy. Because we use shared
            equipment, we cannot guarantee oat milk drinks are completely
            dairy-free.
          </p>
        </div>
      </section>

      <section className="contentBand">
        <div className="sectionHeader">
          <h2>Events</h2>
          <p>
            Booking the coffee stall for an event? We can tailor the menu to
            suit your guests — just mention what you have in mind in the{" "}
            <Link href="/#enquire">enquiry form</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
