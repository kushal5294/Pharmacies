import { Helmet } from "react-helmet-async";
import { Banner } from "../components/elements/Banner";
import { FullAboutUs } from "../components/sections/FullAboutUs";
import { pharmacy } from "../config/pharmacies";

export const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>About Us - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Learn more about ${pharmacy.name}, our history, and our commitment to providing the best pharmacy services in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="About Us" />
      <FullAboutUs />
    </>
  );
};
