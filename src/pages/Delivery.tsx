import { Helmet } from "react-helmet-async";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Banner } from "../components/elements/Banner";
import { DeliveryForm } from "../components/forms/DeliveryForm";
import { pharmacy } from "../config/pharmacies";

export const Delivery = () => {
  return (
    <>
      <Helmet>
        <title>Delivery Services - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Ask ${pharmacy.shortName} about prescription delivery in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Delivery Services" />
      <section id="services" className="form-intro-section mb-13 mt-15">
        <Container className="space-y-10 md:space-y-12 -mt-4">
          <div className="text-center mx-auto space-y-4">
            <Paragraph>
              Tell us where to deliver your medications and how to reach you.
              We’ll review the request and contact you if we need anything
              else.
            </Paragraph>
          </div>
        </Container>
      </section>
      <DeliveryForm />
    </>
  );
};
