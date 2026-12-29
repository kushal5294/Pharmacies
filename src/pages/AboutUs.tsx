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
          content={`Meet ${pharmacy.name}, a local pharmacy in ${pharmacy.city}, ${pharmacy.state}, and learn how we care for the people who come to us.`}
        />
      </Helmet>
      <Banner text="About Us" />
      <FullAboutUs />
    </>
  );
};
