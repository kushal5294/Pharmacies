import { Helmet } from "react-helmet-async";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Banner } from "../components/elements/Banner";
import ConsultForm from "../components/forms/ConsultForm";
import { pharmacy } from "../config/pharmacies";

export const Consult = () => {
  return (
    <>
      <Helmet>
        <title>Talk to a Pharmacist - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Have questions about your medication? Schedule a consultation with an expert pharmacist at ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state} for professional health advice.`}
        />
      </Helmet>
      <Banner text="Talk To Our Pharmacist" />
      <section id="services" className="form-intro-section mb-13 mt-15">
        <Container className="space-y-10 md:space-y-12 -mt-4">
          <div className="text-center mx-auto space-y-4">
            <Paragraph>
              Have a question about a medication, a side effect, or something in
              your daily routine? Write it in the form and request a time to
              talk with our pharmacy team.
            </Paragraph>
          </div>
        </Container>
      </section>
      <ConsultForm />
    </>
  );
};
