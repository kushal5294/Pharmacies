import { pharmacy } from "../../config/pharmacies";

export const AnimatedLogo = () => (
  <div className="w-40 md:w-50 lg:w-50">
    <img
      src={pharmacy.logoPath}
      alt={`${pharmacy.name} logo`}
      className="w-full h-auto"
    />
  </div>
);

export default AnimatedLogo;
