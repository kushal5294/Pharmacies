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
          content={`Explore the wide range of pharmacy services offered at ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}, including prescription refills, delivery, consultations, and more.`}
        />
      </Helmet>
      <Banner text="Services" />
      <FullServices />
    </>
  );
};
