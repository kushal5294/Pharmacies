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
          content={`Set up automatic prescription refills at ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}. Save time and avoid multiple trips to the pharmacy with our convenient auto-refill service.`}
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
