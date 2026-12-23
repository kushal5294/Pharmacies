import { Helmet } from "react-helmet-async";
import { Banner } from "../components/elements/Banner";
import { VaccineInfo } from "../components/sections/VaccineInfo";
import { pharmacy } from "../config/pharmacies";
export const Vaccines = () => {
  return (
    <>
      <Helmet>
        <title>Vaccines - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Learn about how you can get safely vaccinated in ${pharmacy.city}, ${pharmacy.state.slice(0, 2).toUpperCase()}.`}
        />
      </Helmet>
      <Banner text="Vaccines" />
      <VaccineInfo />
    </>
  );
};
