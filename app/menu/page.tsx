import type { Metadata } from "next";

/* =====================================================================
   MENU: edit the drinks offered here.
   ===================================================================== */
const MENU: { hot: MenuItem[]; teas: TeaItem[] } = {
  hot: [
    { name: "Espresso" },
    { name: "Flat White" },
    { name: "Latte" },
    { name: "Cappuccino" },
    { name: "Americano" },
  ],
  // Bird & Blend loose-leaf teas (ingredients as listed by Bird & Blend).
  teas: [
    {
      name: "Great British Cuppa",
      ingredients: "Kenyan black tea, Indian Assam black tea.",
    },
    {
      name: "Strawberry Lemonade",
      ingredients:
        "Apple pieces (32%), elderberries (32%), hibiscus flowers, blackberry leaves, rosehip, lemon peels (3%), orange peels (1%), sunflower petals, strawberry pieces (1%), natural flavouring, lime pieces (0.5%), flavour.",
    },
  ],
};

type MenuItem = { name: string };
type TeaItem = { name: string; ingredients: string };

export const metadata: Metadata = {
  title: "Coffee Menu",

  description:
    "Explore the specialty coffee menu served at Elemental Utopia pop-ups, including espresso, milk drinks and loose-leaf teas.",

  alternates: {
    canonical: "https://elementalutopia.com/menu",
  },
};

const prepNotes = [
  {
    title: "Espresso",
    body: "A concentrated shot of coffee brewed under pressure."
  },
  {
    title: "Flat White",
    body: "Espresso with steamed milk and thin foam, using less milk than a latte."
  },
  {
    title: "Latte",
    body: "Espresso with steamed milk and light foam."
  },
  {
    title: "Cappuccino",
    body: "Espresso with steamed milk and thick foam on top."
  },
  {
    title: "Americano",
    body: "Hot water topped with espresso."
  }
];

export default function MenuPage() {
  return (
    <div className="pageStack">
      <section className="pageHero">
        <div>
          <h1>Menu</h1>
          <p>
            Specialty espresso-based drinks and loose-leaf teas.
          </p>
        </div>
      </section>

      <section className="menuColumns" aria-label="Drinks">
        <div className="menuPanel">
          <h2>Hot</h2>
          <ul className="priceList">
            {MENU.hot.map((drink) => (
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
                <span>{tea.ingredients}</span>
              </li>
            ))}
          </ul>
          <p className="smallNote">
            Teas by Bird &amp; Blend. Packed in an environment that handles nuts,
            so they may contain traces of nuts.
          </p>
        </div>
        <div className="menuPanel">
          <h2>Milk Options</h2>
          <ul className="plainList">
            <li>Oat</li>
            <li>Semi-skimmed</li>
          </ul>
          <p className="smallNote">
            All milk-based drinks contain dairy. Oat milk is available, but due
            to shared equipment we cannot guarantee oat milk drinks are
            completely dairy-free.
          </p>
        </div>
      </section>

      <section className="contentBand">
        <div className="sectionHeader">
          <h2>Drink Preparation</h2>
          <p>
            Espresso is the heart of every drink, so the coffee is dialled in
            throughout the day for balance, sweetness, and clarity.
          </p>
        </div>
        <div className="definitionList">
          {prepNotes.map((note) => (
            <article key={note.title}>
              <h3>{note.title}</h3>
              <p>{note.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
