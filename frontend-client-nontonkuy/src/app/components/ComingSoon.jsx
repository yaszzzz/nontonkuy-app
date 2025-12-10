"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import api from "../../utils/api";

export default function CommingSoon() {
  const [movies, setMovies] = useState([]);
  const gridRef = useRef(null);

  // Fungsi untuk fetch data dari API
  const fetchMovies = async () => {
    try {
      const response = await api.get("/films/add");
      if (response.data && Array.isArray(response.data)) {
        // Map backend response
        const mappedMovies = response.data.map((movie) => ({
          Title: movie.title,
          Poster: movie.poster_file ? `http://localhost:5000/${movie.poster_file.replace(/\\/g, '/')}` : "https://via.placeholder.com/150x200",
          Runtime: `${movie.running_time} min`,
          imdbID: movie.id.toString(),
          Year: new Date(movie.release_date).getFullYear().toString()
        }));
        setMovies(mappedMovies);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const scrollRight = () => {
    if (gridRef.current) {
      gridRef.current.scrollLeft += 300; // Geser 300px ke kanan
    }
  };

  return (
    <div className="relative">
      {/* Grid Film */}
      <div
        className="movie-grid flex overflow-x-scroll scrollbar-hide gap-4 px-4"
        ref={gridRef}
      >
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <Link
              key={movie.imdbID || index}
              href={`/pages/movie/${encodeURIComponent(movie.Title.replace(/\s+/g, "-"))}`}  // Path dinamis untuk detail film
              className="anchor"
            >
              <div className="movie-item flex-shrink-0 w-[150px]">
                <div className="wrapper relative">
                  <div className="card shadow-md">
                    <img
                      src={movie.Poster || "https://via.placeholder.com/150x200"}
                      alt={movie.Title || `Movie ${index + 1}`}
                      className="rounded-lg w-full h-auto"
                    />
                    <div className="info absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 p-2 text-white text-sm rounded-b-lg">
                      <h1 className="font-semibold truncate">
                        {movie.Title || `Movie ${index + 1}`}
                      </h1>
                      <p className="text-xs truncate">
                        {movie.Runtime || `Runtime ${index + 1}`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Judul dan Tahun */}
                <div className="movie-title text-center font-bold mt-2 text-sm">
                  {movie.Title || `Movie ${index + 1}`}
                </div>
                <div className="movie-description text-center text-gray-500 text-xs">
                  {movie.Runtime || `${index + 50 * 2} menit`}
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="text-center text-gray-500 w-full">
            No movies available
          </div>
        )}
      </div>

      {/* Panah kanan */}
      <button
        onClick={scrollRight}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-neutral-600 text-white rounded-full p-2 shadow-md hover:bg-neutral-400 focus:outline-none"
      >
        →
      </button>
    </div>
  );
}
