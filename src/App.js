import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import initialMovies from "./movies";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";

function App() {
  // The movies live here so both pages can use them
  const [movies, setMovies] = useState(initialMovies);

  const addMovie = (movie) => setMovies([...movies, movie]);

  return (
    <Routes>
      <Route path="/" element={<Home movies={movies} onAdd={addMovie} />} />
      <Route path="/movies/:id" element={<MovieDetails movies={movies} />} />
    </Routes>
  );
}

export default App;
