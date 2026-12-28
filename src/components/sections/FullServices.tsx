import { services } from "../../utils/full-services-data";
import { Service } from "../cards/Service";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import { phone } from "../../utils/constants";
import { Link } from "react-router-dom";
import { darkBlue } from "../../utils/constants";
import { pharmacy } from "../../config/pharmacies";
export const FullServices = () => {
  const visibleServices = services.filter(
    (service) =>
      service.title !== "Long-Term & Hospice Care" || pharmacy.offersLongTermCare,
  );

  return (
    <section id="services" className="mb-13 mt-15">
      <Container className="space-y-10 md:space-y-12 -mt-4">
        <div className="text-center mx-auto space-y-4">
          <Title>
            Help with the parts of pharmacy care that take the most time.
          </Title>
          <Paragraph>
            From refills and transfers to delivery and medication packaging,
            choose the service you need below. If you are unsure, call us and we
            can walk through the options with you.
          </Paragraph>
        </div>

        {/* Center last row items */}
        <div className="services-card-grid stagger-children grid grid-cols-2 gap-6 lg:grid-cols-3 lg:gap-8 justify-items-center">
          {visibleServices.map((service, key) => (
            <div
              key={key}
              className={
                service.title === "Contact Our Team"
                  ? pharmacy.offersLongTermCare
                    ? "lg:hidden"
                    : "hidden lg:block"
                  : ""
              }
            >
              <Service
                title={
                  service.title === "Book An Appointment" && pharmacy.offersInHomeVaccines
                    ? "In-Home Vaccinations"
                    : service.title
                }
                description={
                  service.title === "Book An Appointment" && pharmacy.offersInHomeVaccines
                    ? "Ask about bringing select vaccinations to your home."
                    : service.description
                }
                icon={service.icon}
                buttonLink={service.buttonLink}
                buttonText={service.buttonText}
                className="card-hover card-reveal-services"
              />
            </div>
          ))}
        </div>
        <div className="text-center mx-auto space-y-4 max-w-2xl -mb-8">
          <div className="border-t border-[#175a81]/20 pt-5">
            <Paragraph>
              For further details about our services, you may call us at{" "}
              <a
                style={{ color: darkBlue }}
                className="font-semibold hover:underline"
                href={`tel:${phone}`}
              >
                <strong>{phone}</strong>
              </a>{" "}
              or{" "}
              <Link
                style={{ color: darkBlue }}
                className="font-semibold hover:underline"
                to="/contact-us"
              >
                <strong>send us a message</strong>
              </Link>{" "}
              online.
            </Paragraph>
          </div>
        </div>
      </Container>
    </section>
  );
};
