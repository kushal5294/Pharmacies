import { services } from "../../utils/services-data";
import { Service } from "../cards/Service";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Title } from "../shared/Title";
import SellingPoint from "../elements/SellingPoint";
import { pharmacy } from "../../config/pharmacies";

export const Services = () => {
  const transferService = services.find(
    (service) => service.title === "Transfer Prescription",
  )!;
  const refillService = services.find(
    (service) => service.title === "Refill Prescription",
  )!;
  const inHomeVaccinesService = {
    title: "In-Home Vaccinations",
    description: "Ask about bringing select vaccinations to your home.",
    icon: (
      <img
        src="/assets/logos/needle.svg"
        alt="In-home vaccinations"
        className="w-8 h-8"
      />
    ),
    buttonLink: "/vaccines",
    buttonText: "Book",
  };
  const secondService = pharmacy.offersInHomeVaccines
    ? inHomeVaccinesService
    : refillService;
  const remainingServices = services.filter(
    (service) =>
      service.title !== "Transfer Prescription" &&
      service.title !== "Refill Prescription" &&
      (service.title !== "Long-Term & Hospice Care" || pharmacy.offersLongTermCare) &&
      (service.title !== "Automatic Refill" || !pharmacy.offersLongTermCare),
  );
  const visibleServices = [transferService, secondService, ...remainingServices];

  return (
    <section id="services" className="home-services-section">
      {" "}
      <Container className="space-y-10 md:space-y-12 -mt-4">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Title> Our Services</Title>
          <Paragraph>
            From prescription help to delivery, these are the services people
            use most often at our pharmacy.
          </Paragraph>
        </div>
        <SellingPoint />
        <div className="stagger-children grid grid-cols-2 gap-6 lg:grid-cols-3 lg:gap-8">
          {visibleServices.map((service, key) => (
            <Service
              key={key}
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
              className="card-hover card-reveal-left"
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
