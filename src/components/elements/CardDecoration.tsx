interface CardDecorationProps {
  showPills?: boolean;
}

export const CardDecoration = ({ showPills = true }: CardDecorationProps) => {
  if (!showPills) return null;

  return (
  <div className="card-decoration" aria-hidden="true">
    <span className="card-pill card-pill-one" />
    <span className="card-pill card-pill-two" />
    <span className="card-pill card-pill-three" />
    <span className="card-pill card-pill-four" />
    <span className="card-pill card-pill-five" />
    <span className="card-pill card-pill-six" />
  </div>
  );
};
