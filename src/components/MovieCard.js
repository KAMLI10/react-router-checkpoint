import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const { id, title, description, posterURL, rating } = movie;

  return (
    <Link to={`/movies/${id}`} className="card">
      <img src={posterURL} alt={title} />
      <div className="card-body">
        <h2>{title}</h2>
        <p className="rating" aria-label={`${rating} out of 5`}>
          {"★".repeat(rating)}
          {"☆".repeat(5 - rating)}
        </p>
        <p>{description}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
