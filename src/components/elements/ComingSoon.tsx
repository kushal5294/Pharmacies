import { pharmacy } from "../../config/pharmacies";
import { Marquee } from "./Marquee";

export const ComingSoon = () => {
  const text = `🎉 ${pharmacy.banner ?? "Now Open"} 🎉`;

  return (
    <Marquee
      items={[
        {
          key: "banner",
          content: (
            <span className="inline-block px-8 text-lg font-bold uppercase lg:px-16">
              {text}
            </span>
          ),
        },
      ]}
      duration="900s"
      minimumItemsPerTrack={50}
      className="mb-6 bg-[#175a81] py-3 text-white"
    />
  );
};

export default ComingSoon;
