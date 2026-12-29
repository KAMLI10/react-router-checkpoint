import React, { useState } from "react";

const emptyMovie = {
  title: "",
  description: "",
  posterURL: "",
  trailerURL: "",
  rating: 3,
};

function AddMovie({ onAdd }) {
  const [movie, setMovie] = useState(emptyMovie);

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...movie,
      id: Date.now().toString(),
      rating: Number(movie.rating),
    });
    setMovie(emptyMovie);
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add a movie</h2>
      <label>
        Title
        <input name="title" value={movie.title} onChange={handleChange} required />
      </label>
      <label>
        Description
        <input
          name="description"
          value={movie.description}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Poster URL
        <input
          name="posterURL"
          type="url"
          value={movie.posterURL}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Trailer embed URL
        <input
          name="trailerURL"
          type="url"
          placeholder="https://www.youtube.com/embed/..."
          value={movie.trailerURL}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Rating (1 to 5)
        <input
          name="rating"
          type="number"
          min="1"
          max="5"
          value={movie.rating}
          onChange={handleChange}
          required
        />
      </label>
      <button type="submit">Add movie</button>
    </form>
  );
}

export default AddMovie;
