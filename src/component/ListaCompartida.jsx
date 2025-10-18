import React, { useState } from "react";
import { searchMovie } from "../services/tmdb";
import { db } from "../firebaseConfig";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";

export default function ListaCompartida() {
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState([]);

  const handleSearch = async () => {
    const pelis = await searchMovie(query);
    setResultados(pelis);
  };

  const handleAdd = async (pelicula) => {
    const ref = doc(db, "listas", "compartida");
    await updateDoc(ref, {
      peliculas: arrayUnion(pelicula)
    });
  };

  return (
    <div>
      <h2>Lista Compartida</h2>
      <input
        type="text"
        placeholder="Buscar película..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Buscar</button>

      <div>
        {resultados.map((pelicula) => (
          <div key={pelicula.id}>
            <h3>{pelicula.title} ({pelicula.year})</h3>
            <img src={pelicula.poster} alt={pelicula.title} width="100" />
            <p>{pelicula.overview}</p>
            <button onClick={() => handleAdd(pelicula)}>Agregar a lista</button>
          </div>
        ))}
      </div>
    </div>
  );
}
