import "./ActorCard.css";

function ActorCard({
  name,
  birthYear,
  country,
  popularity,
  oscars,
  photo,
  movieCount,
  selected,
  onSelect,
}) {
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      onSelect();
    }
  }

  return (
    <article
      className={selected ? "actor-card actor-card--clickable actor-card--selected" : "actor-card actor-card--clickable"}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
    >
      <img className="actor-card__photo" src={photo} alt={name} />
      <div className="actor-card__body">
        <h3 className="actor-card__name">{name}</h3>
        <p className="actor-card__meta">
          {country} · נולד/ה ב־{birthYear}
        </p>
        <p className="actor-card__movies">סרטים בקטלוג: {movieCount}</p>
        <div className="actor-card__footer">
          <span className="actor-card__popularity">פופולריות {popularity}</span>
          {oscars > 0 && <span className="actor-card__oscar">🏆 {oscars}</span>}
        </div>
      </div>
    </article>
  );
}

export default ActorCard;
