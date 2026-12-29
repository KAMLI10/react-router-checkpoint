import React from "react";
import { Link, useParams } from "react-router-dom";

function MovieDetails({ movies }) {
  // The id comes from the URL: /movies/:id
  const { id } = useParams();
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <main className="app">
        <h1>Movie not found</h1>
        <Link to="/">Back to the home page</Link>
      </main>
    );
  }

  return (
    <main className="app">
      <Link to="/">Back to the home page</Link>
      <h1>{movie.title}</h1>
      <p>{movie.description}</p>
      <div className="trailer">
        <iframe
          src={movie.trailerURL}
          title={`${movie.title} trailer`}
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </main>
  );
}

export default MovieDetails;
