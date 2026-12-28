type PharmacyId = "southland" | "brighton" | "wayne";

export interface PharmacyConfig {
  id: PharmacyId;
  name: string;
  shortName: string;
  city: string;
  state: string;
  phone: string;
  phoneDigits: string;
  email: string;
  fax: string;
  faxDigits: string;
  address: string;
  domain: string;
  emailEndpoint: string;
  logoPath: string;
  animatedCenterPath: string;
  animatedTextPath: string;
  iconPath: string;
  storefrontPath: string;
  privacyNoticePath: string;
  mapEmbedUrl: string;
  mapLink: string;
  hours: Array<{ label: string; value: string }>;
  offersLongTermCare: boolean;
  offersInHomeVaccines: boolean;
  banner?: string;
}

const pharmacies: Record<PharmacyId, PharmacyConfig> = {
  southland: {
    id: "southland",
    name: "Southland Pharmacy",
    shortName: "Southland",
    city: "Taylor",
    state: "Michigan",
    phone: "(734) 398-3989",
    phoneDigits: "7343983989",
    email: "southlandrx@outlook.com",
    fax: "(734) 636-5882",
    faxDigits: "7346365882",
    address: "23485 Eureka Rd, Taylor, MI 48184",
    domain: "southlandpharmacy.net",
    emailEndpoint: "https://southlandpharmacy.net/api/send-email",
    logoPath: "/assets/logos/SouthlandRxLogo.svg",
    animatedCenterPath: "/assets/logos/logo-center.png",
    animatedTextPath: "/assets/logos/SouthlandRxText.svg",
    iconPath: "/assets/logos/BrightonRxIcon.png",
    storefrontPath: "/southland-storefront.webp",
    privacyNoticePath: "/HIPPA-Privacy-Practices-Notice-southland.pdf",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=23485+Eureka+Rd,+Taylor,+MI+48184&output=embed&z=17",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=23485+Eureka+Rd%2C+Taylor%2C+MI+48184",
    hours: [
      { label: "MF", value: "9:00 AM - 6:00 PM" },
      { label: "Sat", value: "9:00 AM - 2:00 PM" },
      { label: "Sun", value: "Closed" },
    ],
    offersLongTermCare: false,
    offersInHomeVaccines: false,
    banner: "Now Open",
  },
  brighton: {
    id: "brighton",
    name: "Brighton Rx Pharmacy",
    shortName: "Brighton Rx",
    city: "Brighton",
    state: "Michigan",
    phone: "(810) 215-7752",
    phoneDigits: "8102157752",
    email: "brightonrx2025@outlook.com",
    fax: "(810) 857-6010",
    faxDigits: "8108576010",
    address: "8688 W. Grand River Ave. Brighton, MI 48116",
    domain: "brightonrxpharmacy.com",
    emailEndpoint: "https://brightonrxpharmacy.com/api/send-email",
    logoPath: "/assets/logos/BrightonRxLogoVec.svg",
    animatedCenterPath: "/assets/logos/logo-center.png",
    animatedTextPath: "/assets/logos/logo-text.png",
    iconPath: "/assets/logos/BrightonRxIcon.png",
    storefrontPath: "/brightonrx-storefront.webp",
    privacyNoticePath: "/HIPPA-Privacy-Practices-Notice-brighton.pdf",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11759.247922109671!2d-83.78533797228832!3d42.53804857227368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88234f8af2baedad%3A0x6e0d996d4397fc78!2s8688%20W%20Grand%20River%20Ave%2C%20Brighton%2C%20MI%2048116!5e0!3m2!1sen!2sus!4v1760290643019!5m2!1sen!2sus",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=8688+W.+Grand+River+Ave,+Brighton,+MI+48116",
    hours: [
      { label: "M-F", value: "9:00 AM - 6:00 PM" },
      { label: "Sat", value: "9:00 AM - 2:00 PM" },
      { label: "Sun", value: "Closed" },
    ],
    offersLongTermCare: true,
    offersInHomeVaccines: true,
    banner: "Now Open",
  },
  wayne: {
    id: "wayne",
    name: "Wayne Rx Drugs",
    shortName: "Wayne Rx",
    city: "Wayne",
    state: "Michigan",
    phone: "(734) 629-4336",
    phoneDigits: "7346294336",
    email: "waynerxdrugs@outlook.com",
    fax: "(734) 469-5219",
    faxDigits: "7344695219",
    address: "34815 W Michigan Ave, Ste B, Wayne, MI 48184",
    domain: "waynerxdrugs.com",
    emailEndpoint: "https://waynerxdrugs.com/api/send-email",
    logoPath: "/assets/logos/WayneRxLogo.svg",
    animatedCenterPath: "/assets/logos/logo-center.png",
    animatedTextPath: "/assets/logos/WayneRxText.svg",
    iconPath: "/assets/logos/BrightonRxIcon.png",
    storefrontPath: "/waynerx-storefront.webp",
    privacyNoticePath: "/HIPPA-Privacy-Practices-Notice-wayne.pdf",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=34815+W+Michigan+Ave+Ste+B,+Wayne,+MI+48184&output=embed&z=17",
    mapLink: "https://maps.app.goo.gl/kXTa7SfGp5HPwBSd7",
    hours: [
      { label: "MTu", value: "8:30 AM - 5:00 PM" },
      { label: "WTh", value: "8:30 AM - 4:30 PM" },
      { label: "Fri", value: "8:30 AM - 3:30 PM" },
      { label: "Weekend", value: "Closed" },
    ],
    offersLongTermCare: false,
    offersInHomeVaccines: false,
  },
};

const requestedId = import.meta.env.VITE_PHARMACY_ID as PharmacyId | undefined;

if (!requestedId || !(requestedId in pharmacies)) {
  throw new Error(
    `VITE_PHARMACY_ID must be one of: ${Object.keys(pharmacies).join(", ")}`,
  );
}

export const pharmacy = pharmacies[requestedId];
export { pharmacies };
