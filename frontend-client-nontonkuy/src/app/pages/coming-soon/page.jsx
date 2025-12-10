"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../../styles/ComingSoonPage.module.css";
import api from "../../../utils/api"; // Pastikan path ini benar sesuai struktur project Anda

export default function ComingSoon() {
  const [movies, setMovies] = useState([]);

  const movieTitles = [
    "Heartbreak Motel",
    "The Wild Robot",
    "Interstellar",
    "Beetlejuice",
    "Avatar: The Way of Water",
    "Officer Black Belt",
    "The Beekeeper",
    "IF",
    "Transformers One",
    "Haikyu!! The Dumpster Battle",
    "Damsel",
    "Rebel Moon – Part Two: The Scargiver",
    "Red One",
    "Wallace & Gromit: Vengeance Most Fowl",
    "That Christmas",
  ];

  // Fetch film berdasarkan judul
  const fetchMoviesByTitle = async () => {
    try {
      const moviesData = await Promise.all(
        movieTitles.map(async (title) => {
          try {
            const response = await api.get("", { params: { t: title } });
            console.log(`Fetched ${title}:`, response.data);
            return {
              title: response.data.Title || "Unknown",
              genre: response.data.Genre || "Unknown",
              runtime: response.data.Runtime || "Unknown",
              director: response.data.Director || "Unknown",
              plot: response.data.Plot || "Unknown",
              poster:
                response.data.Poster !== "N/A"
                  ? response.data.Poster
                  : "https://via.placeholder.com/200x300",
            };
          } catch (err) {
            console.error(`Error fetching ${title}:`, err);
            return null; // Return null jika fetch gagal
          }
        })
      );
      setMovies(moviesData.filter((movie) => movie !== null)); // Filter hasil null
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMoviesByTitle();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.comingSoonContainer}>
        <h1>Coming Soon</h1>
        <p>
          Get ready for the latest films that will be coming to theaters soon.
          Don’t miss out on these upcoming releases!
        </p>
        <div className={styles.comingSoonGrid}>
          {movies.length > 0 ? (
            movies.map((movie, index) => (
              <Link href={`/pages/movie/${movie.id}`} key={index}>
                <div className={styles.comingSoonItem}>
                  <img
                    src={
                      movie.poster ||
                      "https://via.placeholder.com/300x400.png?text=No+Image"
                    }
                    alt={`Poster of ${movie.title}`}
                  />
                  <h3>{movie.title || "Untitled Movie"}</h3>
                  <p>Runtime: {movie.runtime || "Unknown"}</p>
                  <p>{movie.plot}</p>
                </div>
              </Link>
            ))
          ) : (
            <div className={styles.noMoviesText}>
              No upcoming movies available at the moment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
