import MovieCard from "./MovieCard.jsx";
import "./MovieList.css";
import { actors } from "../data/actors.js";

function getCast(movieId) {
  return actors
    .filter(actor => actor.movieIds.includes(movieId))
    .map(actor => actor.name)
    .join(", ");
}

function MovieList({ title, movies }) {
  return (
    <section className="movie-list">
      <h2 className="movie-list__title">{title}</h2>
      {movies.length === 0 ? (
        <p className="movie-list__empty">
          לא נמצאו סרטים. נסו לשנות את החיפוש או את הסינון.
        </p>
      ) : (
        <div className="movie-list__grid">
          {movies.map(movie => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              year={movie.year}
              duration={movie.duration}
              genre={movie.genre}
              rating={movie.rating}
              poster={movie.poster}
              available={movie.available}
              cast={getCast(movie.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieList;
