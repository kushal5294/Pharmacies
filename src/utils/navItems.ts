import { pharmacy } from "../config/pharmacies";

export const navItems = [
  { href: "/", text: "Home" },
  { href: "/vaccines", text: "Vaccines" },
  { href: "/about-us", text: "About Us" },
  { href: "/services", text: "Services" },
  ...(pharmacy.offersLongTermCare
    ? [{ href: "/long-term-care", text: "Long-Term Care" }]
    : []),
  { href: "/resources", text: "Resources" },
  { href: "/contact-us", text: "Contact Us" },
];
