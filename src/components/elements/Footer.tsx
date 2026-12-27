import React from "react";
import { Container } from "../shared/Container";
import { navItems } from "../../utils/navItems";
import { NavItem } from "../shared/NavItem";
import { red } from "../../utils/constants";
import { pharmacy } from "../../config/pharmacies";

export const Footer = () => {
  return (
    <footer
      // style={{ backgroundColor: "#277ae6" }}
      className="relative pt-9 pb-5 bg-transparent"
    >
      <style>{`
        .hide-on-mobile {
          display: none;
        }
        @media (min-width: 768px) {
          .hide-on-mobile {
            display: inline-flex;
          }
        }
      `}</style>
      <Container className="pb-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col items-center gap-3 mb-4 md:mb-0">
            <img
              src={pharmacy.logoPath}
              className="w-50 lg:w-60"
              alt={`${pharmacy.name} logo`}
            />
            <div className=" text-base lg:text-base" style={{ color: red }}>
              © {pharmacy.shortName} {new Date().getFullYear()}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <ul
              className="flex flex-wrap justify-center items-center text-sm lg:text-lg list-none"
              style={{ color: red }}
            >
              {navItems.map((item, key) => {
                const isAboutUs =
                  item.text.toLowerCase() === "about us" ||
                  item.text.toLowerCase() === "resources" ||
                  item.text.toLowerCase() === "vaccines" ||
                  item.text.toLowerCase() === "long-term care";
                const isLastItem = key === navItems.length - 1;

                return (
                  <React.Fragment key={key}>
                    <li
                      className={`inline-flex items-center justify-center whitespace-nowrap px-3 py-0.5 ${
                        isAboutUs ? "hide-on-mobile" : ""
                      }`}
                    >
                      <NavItem href={item.href} text={item.text} />
                    </li>
                    {!isLastItem && (
                      <span
                        style={{ color: red }}
                        className={`mx-3 self-center text-lg ${
                          isAboutUs ? "hide-on-mobile" : ""
                        }`}
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </ul>

            <ul
              className="flex flex-wrap justify-center items-center text-sm lg:text-lg list-none "
              style={{ color: red }}
            >
              {[
                {
                  href: pharmacy.privacyNoticePath,
                  text: "HIPAA Privacy Practices Notice",
                },
              ].map((item, key, arr) => (
                <React.Fragment key={key}>
                  <li className="inline-flex items-center justify-center whitespace-nowrap px-3 py-0.5">
                    <NavItem href={item.href} text={item.text} newTab />
                  </li>
                  {key < arr.length - 1 && (
                    <span
                      className="mx-3  self-center text-sm"
                      style={{ color: red }}
                    >
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
};
