import { Helmet } from "react-helmet-async";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Banner } from "../components/elements/Banner";
import { AutoRefillForm } from "../components/forms/AutoRefillForm";
import { pharmacy } from "../config/pharmacies";

export const AutoRefill = () => {
  return (
    <>
      <Helmet>
        <title>Auto Refills - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Set up a regular prescription refill schedule with ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Auto Refills" />
      <section id="services" className="form-intro-section mb-13 mt-15">
        <Container className="space-y-10 md:space-y-12 -mt-4">
          <div className="text-center mx-auto space-y-4">
            <Paragraph>
              Want fewer trips to the pharmacy? Use the form below to tell us
              which prescriptions you’d like to refill on a regular schedule.
              We’ll contact you after we review the request.
            </Paragraph>
          </div>
        </Container>
      </section>
      <AutoRefillForm />
    </>
  );
};
