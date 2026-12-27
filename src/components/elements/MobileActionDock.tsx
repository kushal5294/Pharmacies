import { useEffect, useRef, useState } from "react";
import { pharmacy } from "../../config/pharmacies";
import { Link } from "react-router-dom";

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

const DirectionsIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <path
      d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <circle cx="12" cy="9" r="2.25" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const MessageIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

export const MobileActionDock = () => {
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const mapsChoiceRef = useRef<HTMLDivElement>(null);
  const actionDockRef = useRef<HTMLElement>(null);
  const encodedAddress = encodeURIComponent(pharmacy.address);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const appleMapsUrl = `https://maps.apple.com/?address=${encodedAddress}`;

  useEffect(() => {
    if (!directionsOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedPopup = mapsChoiceRef.current?.contains(target);
      const clickedDock = actionDockRef.current?.contains(target);

      if (!clickedPopup && !clickedDock) {
        setDirectionsOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [directionsOpen]);

  return (
    <>
      {directionsOpen && (
        <div
          ref={mapsChoiceRef}
          className="mobile-maps-choice"
          role="dialog"
          aria-label="Choose maps app"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#175a81]">Get directions</p>
              <p className="mt-1 text-xs text-[#536068]">Choose your maps app</p>
            </div>
            <button
              type="button"
              className="mobile-maps-close"
              onClick={() => setDirectionsOpen(false)}
              aria-label="Close maps options"
            >
              ×
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              className="mobile-maps-option"
              href={appleMapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setDirectionsOpen(false)}
            >
              <span className="mobile-maps-option-icon mobile-maps-option-icon-apple" aria-hidden="true"></span>
              <span>Apple Maps</span>
            </a>
            <a
              className="mobile-maps-option"
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setDirectionsOpen(false)}
            >
              <span className="mobile-maps-option-icon mobile-maps-option-icon-google">
                <span className="google-g-mark" aria-hidden="true">G</span>
              </span>
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      )}
      <nav ref={actionDockRef} className="mobile-action-dock lg:hidden" aria-label="Quick actions">
        <a
        className="mobile-action-link mobile-action-link-primary"
        href={`tel:${pharmacy.phoneDigits}`}
        aria-label={`Call ${pharmacy.name}`}
        >
          <PhoneIcon />
          <span>Call</span>
        </a>
        <button
          className="mobile-action-link"
          type="button"
          onClick={() => setDirectionsOpen((open) => !open)}
          aria-label={`Get directions to ${pharmacy.name}`}
        >
          <DirectionsIcon />
          <span>Directions</span>
        </button>
        <Link
          className="mobile-action-link"
          to="/contact-us"
          aria-label="Contact us"
        >
          <MessageIcon />
          <span>Contact</span>
        </Link>
      </nav>
    </>
  );
};
