import { Helmet } from "react-helmet-async";
import { Banner } from "../components/elements/Banner";
import { SpecialPackaging } from "../components/sections/SpecialPackaging";
import { pharmacy } from "../config/pharmacies";
export const SpecialPackage = () => {
  return (
    <>
      <Helmet>
        <title>Special Packaging - {pharmacy.name}</title>
        <meta
          name="description"
          content={`See how Dispill® packaging can organize multiple medications for people in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Special Packaging" />
      <SpecialPackaging />
    </>
  );
};
