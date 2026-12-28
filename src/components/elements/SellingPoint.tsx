import { Marquee } from "./Marquee";
import { pharmacy } from "../../config/pharmacies";

export const SellingPoint = () => {
  const sellingPoints = [
    {
      key: "price-match",
      content: (
        <>
          <span className="inline-block px-8 text-lg font-bold uppercase lg:px-16">
            Price Match
          </span>
          <img
            src="/assets/logos/cash.svg"
            alt=""
            aria-hidden="true"
            className="h-8 w-8"
          />
        </>
      ),
    },
    {
      key: "free-delivery",
      content: (
        <>
          <span className="inline-block px-8 text-lg font-bold uppercase lg:px-16">
            Free Delivery
          </span>
          <img
            src="/assets/logos/car-side.svg"
            alt=""
            aria-hidden="true"
            className="h-8 w-8"
          />
        </>
      ),
    },
    ...(pharmacy.offersInHomeVaccines
      ? [
          {
            key: "in-home-vaccinations",
            content: (
              <>
                <span className="inline-block px-8 text-lg font-bold uppercase lg:px-16">
                  In-Home Vaccinations
                </span>
                <img
                  src="/assets/logos/needle.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-8 w-8 brightness-0 invert"
                />
              </>
            ),
          },
        ]
      : []),
  ];

  return (
    <Marquee
      items={sellingPoints}
      duration="450s"
      minimumItemsPerTrack={25}
      className="relative left-1/2 mb-15 w-screen -translate-x-1/2 bg-[#175a81] py-3 text-white"
      ariaLabel="Price match, free delivery, and in-home vaccinations"
    />
  );
};

export default SellingPoint;
