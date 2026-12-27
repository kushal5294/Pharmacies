import { Helmet } from "react-helmet-async";
import { Container } from "../components/shared/Container";
import { Paragraph } from "../components/shared/Paragraph";
import { Banner } from "../components/elements/Banner";
import { darkBlue } from "../utils/constants";
import TransferForm from "../components/forms/TransferForm";
import { pharmacy } from "../config/pharmacies";

export const Transfer = () => {
  return (
    <>
      <Helmet>
        <title>Transfer Prescription - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Easily transfer your prescription to ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state} from another pharmacy. Fill out our simple form and we'll handle the rest.`}
        />
      </Helmet>
      <Banner text="Transfer Prescription" />
      <section id="services" className="form-intro-section mb-13 mt-15">
        <Container className="space-y-10 md:space-y-12 -mt-4">
          <div className="text-center mx-auto space-y-4">
            <Paragraph>
              Moving your prescriptions from another pharmacy to{" "}
              <span style={{ color: darkBlue }} className="font-bold">
                {pharmacy.name}
              </span>
              ? Fill out the form with your current pharmacy and prescription
              details, and we’ll handle the transfer steps with them.
            </Paragraph>
          </div>
        </Container>
      </section>
      <TransferForm />
    </>
  );
};
