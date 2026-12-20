import ActorCard from "./ActorCard.jsx";
import "./ActorList.css";

function ActorList({ title, actors, selectedId, onSelect }) {
  return (
    <section className="actor-list">
      <h2 className="actor-list__title">{title}</h2>
      {actors.length === 0 ? (
        <p className="actor-list__empty">
          לא נמצאו שחקנים. נסו לשנות את החיפוש או את הסינון.
        </p>
      ) : (
        <div className="actor-list__grid">
          {actors.map(actor => (
            <ActorCard
              key={actor.id}
              id={actor.id}
              name={actor.name}
              birthYear={actor.birthYear}
              country={actor.country}
              popularity={actor.popularity}
              oscars={actor.oscars}
              photo={actor.photo}
              movieCount={actor.movieIds.length}
              selected={actor.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ActorList;
