import { pharmacy } from "../../config/pharmacies";
import { BrightonAnimatedLogo } from "./BrightonAnimatedLogo";

export const AnimatedLogo = () => {
  if (pharmacy.id === "brighton") return <BrightonAnimatedLogo />;

  return (
    <div className="w-40 md:w-50 lg:w-50">
      <img
        src={pharmacy.logoPath}
        alt={`${pharmacy.name} logo`}
        className="w-full h-auto"
      />
    </div>
  );
};

export default AnimatedLogo;
