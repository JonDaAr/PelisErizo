import React from "react";
import MovieCard from "../moviCard/MovieCard.jsx";
import "./MovieGrid.css";

export default function MovieGrid({ movies }) {
  console.log(movies)
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
