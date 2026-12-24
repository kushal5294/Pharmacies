import { pharmacy } from "../../config/pharmacies";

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

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
    <rect x="3" y="4.5" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M16 3v3M8 3v3M3 9h18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
  </svg>
);

export const MobileActionDock = () => (
  <nav className="mobile-action-dock lg:hidden" aria-label="Quick actions">
    <a
      className="mobile-action-link"
      href={`tel:${pharmacy.phoneDigits}`}
      aria-label={`Call ${pharmacy.name}`}
    >
      <PhoneIcon />
      <span>Call</span>
    </a>
    <a
      className="mobile-action-link"
      href={pharmacy.mapLink}
      target="_blank"
      rel="noreferrer"
      aria-label={`Get directions to ${pharmacy.name}`}
    >
      <DirectionsIcon />
      <span>Directions</span>
    </a>
    <a
      className="mobile-action-link mobile-action-link-primary"
      href="/booking"
      aria-label="Book an appointment"
    >
      <CalendarIcon />
      <span>Book</span>
    </a>
  </nav>
);
