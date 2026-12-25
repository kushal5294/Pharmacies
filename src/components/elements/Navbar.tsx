import { useEffect, useRef, useState } from "react";
import { Container } from "../shared/Container";
import { AnimatedLogo } from "./AnimatedLogo";
import { NavItem } from "../shared/NavItem";
import { phone, email, fax } from "../../utils/constants";
import { darkBlue } from "../../utils/constants";

export const navItems = [
  { href: "/", text: "Home" },
  { href: "/vaccines", text: "Vaccines" },
  { href: "/about-us", text: "About Us" },
  { href: "/services", text: "Services" },
  { href: "/resources", text: "Resources" },
  { href: "/contact-us", text: "Contact Us" },
];

export const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (!mobileMenuRef.current?.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [dropdownOpen]);

  return (
    <header className="z-50 py-6 bg-transparent" style={{ color: darkBlue }}>
      <Container>
        <nav className="w-full flex flex-col lg:flex-row lg:items-start lg:justify-between">
          {/* --- Top Row: Logo + Dropdown / Nav Links --- */}
          <div className="w-full flex justify-between items-center mb-4 lg:mb-0">
            {/* Logo */}
            <a
              href="/"
              className="flex-shrink-0 flex items-center leading-none"
            >
              <AnimatedLogo />
            </a>

            {/* Dropdown for small/medium */}
            <div ref={mobileMenuRef} className="lg:hidden relative mt-4">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="mobile-nav-toggle flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-3 py-2"
                  aria-expanded={dropdownOpen}
                  aria-label={dropdownOpen ? "Close menu" : "Open menu"}
                >
                {/* Hamburger icon */}
                <span className="flex flex-col justify-between w-5 h-4">
                  <span className="block h-0.5 bg-current rounded"></span>
                  <span className="block h-0.5 bg-current rounded"></span>
                  <span className="block h-0.5 bg-current rounded"></span>
                </span>
              </button>

              {dropdownOpen && (
                <ul
                  className="mobile-nav-menu absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl z-50"
                >
                  {navItems.map((item, key) => (
                    <li
                      key={key}
                      className="mobile-nav-item"
                    >
                      <a
                        href={item.href}
                        className="block px-5 py-3.5 whitespace-nowrap"
                        onClick={() => setDropdownOpen(false)}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Nav Links + Contact Info for large screens */}
            <div className="hidden lg:flex flex-col ml-auto justify-start gap-1 mt-6">
              {/* Nav Links */}
              <ul className="flex flex-row items-center justify-end text-base list-none">
                {navItems.map((item, key) => (
                  <li
                    key={key}
                    className="items-center justify-center whitespace-nowrap px-3"
                  >
                    <NavItem href={item.href} text={item.text} />
                  </li>
                ))}
              </ul>

              {/* Contact Info in the same container, row below links */}
              <div
                className="flex flex-row items-center gap-4 text-lg"
                style={{ color: darkBlue }}
              >
                {/* Email */}
                <div className="flex items-center gap-2 px-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 8 6"
                    fill="currentColor"
                    className="w-5 h-5 align-middle"
                  >
                    <path d="m0 0h8v6h-8zm.75 .75v4.5h6.5v-4.5zM0 0l4 3 4-3v1l-4 3-4-3z" />
                  </svg>
                  <a
                    href={`mailto:${email}`}
                    style={{ color: darkBlue }}
                    className="group relative inline-block transition-colors duration-200 hover:text-[#246b92]"
                  >
                    {email}
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-2 px-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="feather feather-phone w-5 h-5 align-middle"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <a
                    href={`tel:${phone}`}
                    style={{ color: darkBlue }}
                    className="group relative inline-block transition-colors duration-200 hover:text-[#246b92]"
                  >
                    {phone}
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
                  </a>
                </div>
                {/* Fax */}
                <div className="flex items-center gap-2 px-3">
                  <img
                    src="/assets/logos/fax.svg"
                    alt="Fax Icon"
                    className="w-5 h-5 align-middle"
                  />
                  <a
                    href={`tel:${fax}`}
                    style={{ color: darkBlue }}
                    className="group relative inline-block transition-colors duration-200 hover:text-[#246b92]"
                  >
                    {fax}
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* --- Contact Info for small/medium --- */}
          <div
            className="w-full flex flex-col items-center justify-center lg:hidden text-base md:text-lg gap-2"
            style={{ color: darkBlue }}
          >
            <div className="flex flex-row items-center gap-2">
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="feather feather-phone w-5 h-5 align-middle"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <a
                  href={`tel:${phone}`}
                  style={{ color: darkBlue }}
                  className="group relative inline-block transition-colors duration-200 hover:text-[#246b92]"
                >
                  {phone}
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
                </a>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/assets/logos/fax.svg"
                  alt="Fax Icon"
                  className="w-5 h-5 align-middle"
                />
                  <a
                    href={`tel:${fax}`}
                    style={{ color: darkBlue }}
                    className="group relative inline-block transition-colors duration-200 hover:text-[#246b92]"
                  >
                    {fax}
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
                  </a>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 8 6"
                fill="currentColor"
                className="w-5 h-5 align-middle"
              >
                <path d="m0 0h8v6h-8zm.75 .75v4.5h6.5v-4.5zM0 0l4 3 4-3v1l-4 3-4-3z" />
              </svg>
              <a
                href={`mailto:${email}`}
                style={{ color: darkBlue }}
                className="group relative inline-block transition-colors duration-200 hover:text-[#246b92]"
              >
                {email}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
              </a>
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
};
