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
          content={`See which vaccines are available at ${pharmacy.name} in ${pharmacy.city}, ${pharmacy.state}.`}
        />
      </Helmet>
      <Banner text="Vaccines" />
      {pharmacy.offersInHomeVaccines && (
        <div className="mx-auto mt-8 max-w-3xl px-5 sm:px-6">
          <div className="page-reveal relative overflow-hidden rounded-2xl border border-[#175a81]/25 bg-[#f7f6f2]/80 px-5 py-5 shadow-[0_0_44px_rgba(247,77,77,0.28),0_10px_24px_rgba(23,90,129,0.08)] sm:px-7">
            <div className="in-home-vaccine-glow absolute -right-14 -top-16 h-40 w-40 rounded-full bg-[#f74d4d]/25 blur-3xl" />
            <div className="relative flex items-center gap-4 text-left">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#175a81] text-white shadow-sm">
                <img
                  src="/assets/logos/needle.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-6 w-6 brightness-0 invert"
                />
              </div>
              <div>
                <p className="font-bold text-[#175a81]">In-home vaccinations available</p>
                <p className="mt-1 text-sm leading-6 text-heading-3">
                  Call us to ask whether an in-home vaccination is right for you
                  or someone in your family.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <VaccineInfo />
    </>
  );
};
