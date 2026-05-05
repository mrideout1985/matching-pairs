export const Card = ({
  emoji,
  flipped,
  onClick,
}: {
  emoji: string;
  flipped: boolean;
  onClick: () => void;
}) => {
  return (
    <div onClick={onClick} className={`card ${flipped ? "card--flipped" : ""}`}>
      <div className="card__inner">
        <div className="card__front">?</div>
        <div className="card__back">{emoji}</div>
      </div>
    </div>
  );
};
