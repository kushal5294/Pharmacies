import { neutralBlue } from "../../utils/constants";
import { Link } from "react-router-dom";
interface BtnLinkProps {
  href: string;
  text: string;
  className?: string;
}

export const BtnLink = ({ href, text, className = "" }: BtnLinkProps) => {
  const classes = `brand-action px-6 py-3 rounded-full outline-none relative overflow-hidden border cursor-pointer shadow-[0_7px_16px_rgba(91,72,48,0.12)] transition-colors duration-200 ${className}`;
  const content = <span className="relative z-10 text-white"> {text}</span>;

  if (href.startsWith("/")) {
    return (
      <Link to={href} style={{ backgroundColor: neutralBlue, borderColor: neutralBlue }} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      style={{ backgroundColor: neutralBlue, borderColor: neutralBlue }}
      className={classes}
    >
      {content}
    </a>
  );
};
