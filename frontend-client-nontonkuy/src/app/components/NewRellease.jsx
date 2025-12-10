"use client";

import { useEffect, useState } from "react";
import api from "../../utils/api";
import Link from "next/link";

export default function NewReleases() {
  const [movies, setMovies] = useState([]);

  // Daftar judul film yang ingin difetch
  const movieTitles = [
    "The Batman",
    "Inception",
    "Interstellar",
    "Dune",
    "Avatar: The Way of Water",
    "Doraemon",
    "Pixar",
  ];

  // Fetch film terbaru dari backend
  const fetchMoviesByTitle = async () => {
    try {
      const response = await api.get("/films/add");
      if (response.data && Array.isArray(response.data)) {
        // Ambil data terbaru (bisa di sort by release_date jika perlu, disini ambil raw dulu)
        const mappedMovies = response.data.map(movie => ({
          title: movie.title,
          genre: movie.genre || "Unknown",
          runtime: `${movie.running_time} min`,
          director: movie.director || "Unknown",
          year: new Date(movie.release_date).getFullYear().toString(), // Added year map
          poster: movie.poster_file ? `http://localhost:5000/${movie.poster_file.replace(/\\/g, '/')}` : "https://via.placeholder.com/200x300",
        }));
        setMovies(mappedMovies);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMoviesByTitle();
  }, []);

  return (
    <section>
      <h2 className="nonton-section-title">New Releases</h2>
      <div className="nonton-movie-grid">
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <div key={index} className="nonton-movie-card">
              <Link href={`/pages/movie/${movie.title}`}>
                <img src={movie.poster} alt={movie.title} />
                <div className="nonton-movie-info">
                  <div className="nonton-movie-title">{movie.title}</div>
                  <div className="nonton-movie-details">
                    {movie.year} | {movie.genre} | {movie.runtime}
                  </div>
                  <div className="nonton-movie-director">
                    Director: {movie.director}
                  </div>
                </div>
                <div className="nonton-movie-actions">
                  <Link href="#" className="nonton-trailer-btn">
                    Trailer
                  </Link>
                  <span className="nonton-icon">❤️</span>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500">No movies available</div>
        )}
      </div>
    </section>
  );
}
