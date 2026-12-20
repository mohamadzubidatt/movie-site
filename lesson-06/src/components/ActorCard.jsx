import "./ActorCard.css";

const currentYear = new Date().getFullYear();

function ActorCard({
  id,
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
  const age = currentYear - birthYear;
  const moviesText = movieCount === 1 ? "סרט אחד" : `${movieCount} סרטים`;

  return (
    <article
      className={selected ? "actor-card actor-card--clickable actor-card--selected" : "actor-card actor-card--clickable"}
      onClick={() => onSelect(id)}
    >
      <img className="actor-card__photo" src={photo} alt={name} />
      <div className="actor-card__body">
        <h3 className="actor-card__name">{name}</h3>
        <p className="actor-card__meta">
          {country} · גיל {age}
        </p>
        <p className="actor-card__movies">{moviesText} בקטלוג</p>
        <div className="actor-card__footer">
          <span className="actor-card__popularity">פופולריות {popularity}</span>
          {oscars > 0 && <span className="actor-card__oscar">🏆 {oscars}</span>}
        </div>
      </div>
    </article>
  );
}

export default ActorCard;
