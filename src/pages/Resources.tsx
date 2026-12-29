import { Helmet } from "react-helmet-async";
import { Banner } from "../components/elements/Banner";
import { ResourceLinks } from "../components/sections/ResourceLinks";
import { pharmacy } from "../config/pharmacies";

export const Resources = () => {
  return (
    <>
      <Helmet>
        <title>Resources - {pharmacy.name}</title>
        <meta
          name="description"
          content={`Find reliable medication information selected by ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Resources" />
      <ResourceLinks />
    </>
  );
};
