/* import React, { useState } from "react";
import { searchMovie } from "../../api/TMBd";
import "../../assets/colors/colors.css";
import "./BuscarPelicula.css";

export default function BuscarPelicula({ setMovies }) {
  const [query, setQuery] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    const results = await searchMovie(query);
    setMovies(results);
  };

  return (
    <form className="buscar-form" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Buscar película..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
 */