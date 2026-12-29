import { Helmet } from "react-helmet-async";
import { Banner } from "../components/elements/Banner";
import { FullServices } from "../components/sections/FullServices";
import { pharmacy } from "../config/pharmacies";

export const Services = () => {
  return (
    <>
      <Helmet>
        <title>Our Services - {pharmacy.name}</title>
        <meta
          name="description"
          content={`See the prescription, delivery, packaging, and pharmacist services available from ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Services" />
      <FullServices />
    </>
  );
};
