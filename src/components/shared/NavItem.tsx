import { Link } from "react-router-dom";

interface NavItemProps {
  href: string;
  text: string;
  newTab?: boolean;
}

export const NavItem = ({ href, text, newTab }: NavItemProps) => {
  const className =
    "group relative inline-block py-3 font-medium no-underline transition-colors duration-200 ease-linear hover:text-[#246b92]";
  const content = (
    <>
      {text}
      <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#246b92] transition-all duration-200 group-hover:w-3/4" />
    </>
  );

  if (href.startsWith("/") && !newTab) {
    return <Link to={href} className={className}>{content}</Link>;
  }

  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={className}
    >
      {content}
    </a>
  );
};
