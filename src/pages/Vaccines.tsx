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
      {pharmacy.offersInHomeVaccines && (
        <div className="mx-auto mt-8 max-w-3xl px-5 sm:px-6">
          <div className="rounded-2xl border border-[#175a81]/25 bg-[#f7f6f2]/80 px-5 py-4 text-center shadow-[0_10px_24px_rgba(23,90,129,0.08)]">
            <p className="font-bold text-[#175a81]">In-home vaccinations available</p>
            <p className="mt-1 text-sm text-heading-3">
              Ask our team whether an in-home vaccination is available for your needs.
            </p>
          </div>
        </div>
      )}
      <VaccineInfo />
    </>
  );
};
