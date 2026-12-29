import React, { useState } from "react";
import AddMovie from "../components/AddMovie";
import Filter from "../components/Filter";
import MovieList from "../components/MovieList";

function Home({ movies, onAdd }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);

  // Keep the movies that match both the title and the minimum rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(title.trim().toLowerCase()) &&
      movie.rating >= rating
  );

  return (
    <main className="app">
      <h1>My favourite movies</h1>
      <Filter
        title={title}
        rating={rating}
        onTitleChange={setTitle}
        onRatingChange={setRating}
      />
      <MovieList movies={filteredMovies} />
      <AddMovie onAdd={onAdd} />
    </main>
  );
}

export default Home;
