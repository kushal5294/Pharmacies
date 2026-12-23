import { Helmet } from "react-helmet-async";
import { Banner } from "../components/elements/Banner";
import { Vitamins } from "../components/sections/Vitamins";
import { pharmacy } from "../config/pharmacies";
export const VitaminsAndSupplements = () => {
  return (
    <>
      <Helmet>
        <title>Vitamins & Supplements - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Shop a wide selection of high-quality vitamins and supplements at ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state} to support your health and wellness goals.`}
        />
      </Helmet>
      <Banner text="Vitamins & Supplements" />
      <Vitamins />
    </>
  );
};
