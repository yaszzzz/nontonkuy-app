"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import api from "../../utils/api";

export default function MovieCarousel() {
  const carouselRef = useRef(null);
  const [movies, setMovies] = useState([]);

  // Daftar judul film untuk carousel
  const movieTitles = [
    "Venom: The Last Dance",
    "Despicable Me 4",
    "Deadpool & Wolverine",
    "Dune: Part Two",
    "Godzilla x Kong: The New Empire",
  ];

  useEffect(() => {
    // Fetch data film berdasarkan judul
    // Fetch data film dari backend
    const fetchMovies = async () => {
      try {
        const response = await api.get("/films/add");
        if (response.data && Array.isArray(response.data)) {
          // Ambil 5 film terbaru atau acak untuk carousel
          const slicedMovies = response.data.slice(0, 5);

          const mappedMovies = slicedMovies.map(movie => ({
            title: movie.title,
            runtime: `${movie.running_time} min`,
            description: movie.overview,
            poster: movie.poster_file ? `http://localhost:5000/${movie.poster_file.replace(/\\/g, '/')}` : "https://via.placeholder.com/300x200",
          }));
          setMovies(mappedMovies);
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    fetchMovies();
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    let scrollInterval;

    const startAutoScroll = () => {
      scrollInterval = setInterval(() => {
        if (carousel) {
          carousel.scrollLeft += 1; // Scroll horizontal
          if (
            carousel.scrollLeft + carousel.offsetWidth >=
            carousel.scrollWidth
          ) {
            carousel.scrollLeft = 0; // Reset scroll
          }
        }
      }, 20); // Kecepatan scroll (ms)
    };

    startAutoScroll();

    return () => clearInterval(scrollInterval); // Bersihkan interval saat komponen di-unmount
  }, []);

  return (
    <section className="konten">
      <div
        className="carousel flex overflow-x-scroll scrollbar-hide "
        ref={carouselRef}
      >
        {movies.length > 0 ? (
          movies.map((movie, index) => (
            <div key={index} className="flex-shrink-0">
              <Link href={`/pages/movie/${movie.title}`}>
                <section className="hero">
                  <div className="hero-content">
                    <h2>{movie.title}</h2>
                    <p>{movie.runtime}</p>
                    <p>{movie.description}</p>
                  </div>
                  <img src={movie.poster} alt={movie.title} />
                </section>
              </Link>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500">Loading movies...</div>
        )}
      </div>
    </section>
  );
}
