import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "@/lib/siteConfig";

const footerLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/services", label: "Services" },
  { href: "/logo", label: "Our Logo" },
  { href: "/about", label: "Story" },
  { href: "/booking", label: "Book" },
  { href: "/connect", label: "Connect" },
];

export function SiteFooter() {
  // Never show an earlier year than 2027 (the current trading year).
  const year = Math.max(new Date().getFullYear(), 2027);

  return (
    <footer className="siteFooter">
      <div className="footerBrand">
        <p>Elemental Utopia</p>
        <p>Specialty coffee stall for workplaces, events and communities across West London.</p>
      </div>

      <nav className="footerLinks" aria-label="Footer">
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="footerContact">
        <a href={CONTACT_MAILTO} aria-label={`Email ${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Instagram @{INSTAGRAM_HANDLE}
        </a>
      </div>

      <p className="footerCopyright">
        © {year} Elemental Utopia. All rights reserved.
      </p>
    </footer>
  );
}
