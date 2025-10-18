import React, { useState, useEffect } from "react";
import NavSearch from "../../component/nav/Nav";
import MovieGrid from "../../component/movieGrid/MovieGrid";
import MovieCarousel from "../../component/carrusel/MovieCarousel";
import { getRandomMovies, getLatestMovies, getRecommendedMovies } from "../../api/TMBd";

export default function Home() {

  const [randomMovies, setRandomMovies] = useState([]);
  const [latestMovies, setLatestMovies] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      setRandomMovies(await getRandomMovies());
      setLatestMovies(await getLatestMovies());
      setRecommendedMovies(await getRecommendedMovies());
    }
    fetchData();
  }, []);

  return (
    <div>
      <NavSearch/>
      <MovieCarousel title="🎲 Al azar" movies={randomMovies} />
      <MovieCarousel title="🆕 Últimos lanzamientos" movies={latestMovies} />
      <MovieCarousel title="✨ Recomendadas" movies={recommendedMovies} />
      
    </div>
  );
}
