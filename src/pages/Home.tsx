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
          content={`Your friendly neighborhood pharmacy in ${pharmacy.city}, ${pharmacy.state}, offering prescription refills, delivery, and personalized health services.`}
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
