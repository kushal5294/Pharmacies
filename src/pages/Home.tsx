import { Helmet } from "react-helmet-async";
import { AboutUsComp } from "../components/sections/AboutUs";
import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { pharmacy } from "../config/pharmacies";
import ComingSoon from "../components/elements/ComingSoon";

export const Home = () => {
  return (
    <>
      <Helmet>
        <title>{pharmacy.name}</title>
        <meta
          name="description"
          content={`${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}, offers prescription refills, delivery, and personal help with your medications.`}
        />
      </Helmet>
      {pharmacy.banner && <ComingSoon />}
      <Hero />
      <div className="h-16" />

      <Services />
      <div className="h-16" />

      <AboutUsComp />
      <div className="h-16" />
    </>
  );
};
