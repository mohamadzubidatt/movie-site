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

  const text = query.trim().toLowerCase();

  let shownActors = actors;
  if (country !== "all") {
    shownActors = shownActors.filter(actor => actor.country === country);
  }
  if (text !== "") {
    shownActors = shownActors.filter(actor =>
      actor.name.toLowerCase().includes(text)
    );
  }
  shownActors = [...shownActors].sort(compareActors);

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

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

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
        <button className="btn">רק זוכי אוסקר</button>
      </div>

      <ActorList title={`כל השחקנים (${shownActors.length})`} actors={shownActors} />
    </>
  );
}

export default ActorsPage;
