import { neutralBlue } from "../../utils/constants";
interface BtnLinkProps {
  href: string;
  text: string;
  className?: string;
}

export const BtnLink = ({ href, text, className = "" }: BtnLinkProps) => {
  return (
    <a
      href={href}
      style={{ backgroundColor: neutralBlue, borderColor: neutralBlue }}
      className={`brand-action px-6 py-3 rounded-full outline-none relative overflow-hidden border cursor-pointer shadow-[0_7px_16px_rgba(91,72,48,0.12)] transition-colors duration-200 ${className}`}
    >
      <span className="relative z-10 text-white"> {text}</span>
    </a>
  );
};
