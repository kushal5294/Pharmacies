import { Helmet } from "react-helmet-async";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Banner } from "../components/elements/Banner";
import { ContactForm } from "../components/forms/ContactForm";
import { pharmacy } from "../config/pharmacies";

export const ContactUs = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Get in touch with ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}. Find our address, phone number, and a contact form to send us a message for any questions or concerns.`}
        />
      </Helmet>
      <Banner text="Contact Us" />
      <section id="services" className="form-intro-section mb-13 mt-15">
        <Container className="space-y-10 md:space-y-12 -mt-4">
          <div className="text-center mx-auto space-y-4">
            <Paragraph>
              Have a question or comment? Send it below and our pharmacy team
              will get back to you.
            </Paragraph>
          </div>
        </Container>
      </section>
      <ContactForm />
    </>
  );
};
