import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";

// Every country once, built from the data, so a new actor's country shows up by itself
const countries = actors
  .map(actor => actor.country)
  .filter((country, index, all) => all.indexOf(country) === index)
  .sort((a, b) => a.localeCompare(b, "he"));

function ActorsPage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [onlyOscar, setOnlyOscar] = useState(false);

  const mostPopular = actors.filter(actor => actor.popularity >= 90);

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

  function compareActors(a, b) {
    if (sortBy === "age") {
      return b.birthYear - a.birthYear; // youngest first
    }
    if (sortBy === "popularity") {
      return b.popularity - a.popularity;
    }
    if (sortBy === "movies") {
      return b.movieIds.length - a.movieIds.length;
    }
    return a.name.localeCompare(b.name);
  }

  function toggleOscar() {
    setOnlyOscar(!onlyOscar);
  }

  function resetFilters() {
    setOnlyOscar(false);
    setQuery("");
    setCountry("all");
  }

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

      <ActorList title="הכי פופולריים" actors={mostPopular} />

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
          onClick={toggleOscar}
        >
          רק זוכי אוסקר
        </button>
        {isFiltered && (
          <button className="btn" onClick={resetFilters}>
            ניקוי
          </button>
        )}
      </div>

      <ActorList title={`כל השחקנים (${shownActors.length})`} actors={shownActors} />
    </>
  );
}

export default ActorsPage;
