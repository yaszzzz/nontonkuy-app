"use client";

import { useEffect, useState } from "react";
import "../../styles/TheatersPage.module.css";
import api from "../../../utils/api"; // Sesuaikan path ini dengan struktur proyek Anda
import Page from "@/app/loading";

const NowShowing = () => {
  const [movies, setMovies] = useState([]);

  const movieTitles = [
    "The Matrix Resurrections",
    "Black Panther: Wakanda Forever",
    "Spider-Man: No Way Home",
    "The Batman",
    "Doctor Strange in the Multiverse of Madness",
    "Thor: Love and Thunder",
  ];

  // Fetch data berdasarkan judul film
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
              poster:
                response.data.Poster !== "N/A"
                  ? response.data.Poster
                  : "https://via.placeholder.com/300x400.png?text=No+Image",
            };
          } catch (err) {
            console.error(`Error fetching ${title}:`, err);
            return null;
          }
        })
      );
      setMovies(moviesData.filter((movie) => movie !== null));
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMoviesByTitle();
  }, []);

  return (
    <>
      <div className="container">
        <div className="now-showing-container">
          <h1>Now Showing</h1>
          <p>
            Catch the latest movies now playing in theaters. Check out the
            trailers and find a showtime near you!
          </p>
          <div className="now-showing-grid">
            {movies.length > 0 ? (
              movies.map((movie, index) => (
                <div className="now-showing-item" key={index}>
                  <img src={movie.poster} alt={`Poster of ${movie.title}`} />
                  <h3>{movie.title}</h3>
                  <p>Genre: {movie.genre}</p>
                  <button className="trailer-button">Watch Trailer</button>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500">
                No movies are currently showing.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NowShowing;
