import { useState } from "react";
import ActorList from "../components/ActorList.jsx";
import ActorsToolbar from "../components/ActorsToolbar.jsx";
import MovieList from "../components/MovieList.jsx";
import { actors } from "../data/actors.js";
import { movies } from "../data/movies.js";

const countries = actors
  .map(actor => actor.country)
  .filter((country, index, all) => all.indexOf(country) === index);

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [onlyOscar, setOnlyOscar] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const popular = actors.filter(actor => actor.popularity >= 90);

  const text = query.trim().toLowerCase();

  let shownActors = actors;
  if (onlyOscar) {
    shownActors = shownActors.filter(actor => actor.oscars > 0);
  }
  if (country !== "all") {
    shownActors = shownActors.filter(actor => actor.country === country);
  }
  if (text !== "") {
    shownActors = shownActors.filter(actor =>
      actor.name.toLowerCase().includes(text)
    );
  }
  shownActors = [...shownActors].sort(compareActors);

  const isFiltered = onlyOscar || country !== "all" || text !== "";

  const selectedActor = actors.find(actor => actor.id === selectedId);
  const actorMovies = selectedActor
    ? movies.filter(movie => selectedActor.movieIds.includes(movie.id))
    : [];

  function compareActors(a, b) {
    if (sortBy === "age") {
      return b.birthYear - a.birthYear;
    }
    if (sortBy === "popularity") {
      return b.popularity - a.popularity;
    }
    if (sortBy === "movies") {
      return b.movieIds.length - a.movieIds.length;
    }
    return a.name.localeCompare(b.name);
  }

  function resetFilters() {
    setQuery("");
    setCountry("all");
    setOnlyOscar(false);
  }

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

      {selectedActor && (
        <section className="actor-movies">
          <MovieList title={`הסרטים של ${selectedActor.name}`} movies={actorMovies} />
          <button className="btn actor-movies__close" onClick={() => setSelectedId(null)}>
            סגירה
          </button>
        </section>
      )}

      <ActorList
        title="שחקנים פופולריים"
        actors={popular}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      <div className="toolbar">
        <ActorsToolbar
          query={query}
          onQueryChange={setQuery}
          country={country}
          onCountryChange={setCountry}
          countries={countries}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <button
          className={onlyOscar ? "btn btn--active" : "btn"}
          onClick={() => setOnlyOscar(!onlyOscar)}
        >
          רק זוכי אוסקר
        </button>
        {isFiltered && (
          <button className="btn" onClick={resetFilters}>
            ניקוי
          </button>
        )}
      </div>

      <ActorList
        title={`כל השחקנים (${shownActors.length})`}
        actors={shownActors}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </>
  );
}

export default ActorsPage;
