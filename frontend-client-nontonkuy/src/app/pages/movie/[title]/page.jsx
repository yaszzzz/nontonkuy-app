"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../utils/api"; // Pastikan path ini sesuai dengan lokasi API utils Anda
import "../../../styles/MoviePage.css"; // Sesuaikan lokasi file CSS
import Page from "@/app/loading";

export default function MoviePage() {
  const { title } = useParams(); // Ambil parameter dinamis dari URL
  const [movie, setMovie] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  // Data untuk grid
  const items = [
    {
      id: 1,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_wDiBh4dxjxr1tdnBOSt37M5VOEwrrEl8kA&s",
      title: "Platinum Cineplex Pakuwon Mall Solo Baru",
      link: "https://www.platinumcineplex.co.id/",
    },
    {
      id: 2,
      image:
        "https://jadwalnonton.com/data/upload/movies/2017/grand-mall-xxi-solo.jpg",
      title: "XXI Solo Grand Mall",
      link: "https://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKAGRAN&movie_id=",
    },
    {
      id: 3,
      image:
        "https://asset-2.tstatic.net/solo/foto/bank/images/bioskop-xxi-solo-paragon-buka-lagi.jpg",
      title: "XXI Solo Square",
      link: "https://www.21cineplex.comhttps://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKASOSQ&movie_id=",
    },
    {
      id: 4,
      image:
        "https://s3.ap-southeast-1.amazonaws.com/cdn.orbit/wp-content/uploads/2021/12/28172115/covtraso-1.jpg",
      title: "Cinemas Transmart Solo",
      link: "https://www.cgv.id/en/schedule/cinema/041",
    },
    {
      id: 5,
      image:
        "https://asset-2.tstatic.net/solo/foto/bank/images/edung-bioskop-xxi-di-the-park-mall-solo-baru-kecamatan-grogol-kab.jpg",
      title: "The Park Cinema XXI",
      link: "https://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKATHPA&movie_id=",
    },
  ];
  useEffect(() => {
    if (!title) return;

    const fetchMovieDetails = async () => {
      try {
        // Decode title dari URL
        const formattedTitle = decodeURIComponent(title.replace(/-/g, " "));

        // Fetch semua film dari backend
        const response = await api.get("/films/add");

        if (response.data && Array.isArray(response.data)) {
          // Cari film yang cocok berdasarkan title
          const foundMovie = response.data.find(m =>
            m.title.toLowerCase() === formattedTitle.toLowerCase()
          );

          if (foundMovie) {
            const mappedMovie = {
              Title: foundMovie.title,
              Plot: foundMovie.overview || "No description available.",
              Director: foundMovie.director || "Unknown",
              Runtime: `${foundMovie.running_time} min`,
              Released: new Date(foundMovie.release_date).toLocaleDateString(),
              Actors: foundMovie.cast_film || "Unknown",
              Poster: foundMovie.poster_file ? `http://localhost:5000/${foundMovie.poster_file.replace(/\\/g, '/')}` : "https://via.placeholder.com/300x450"
            };
            setMovie(mappedMovie);
          } else {
            console.error("Movie not found in backend list");
            // Optional: Handle not found state
          }
        }
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    fetchMovieDetails();
  }, [title]);

  if (!movie) {
    return (
      <div>
        <Page />
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="movie-hero">
        <h1>{movie.Title || "Unknown Title"}</h1>
      </section>
      {/* Main Content */}
      <section className="movie-content">
        {/* Trailer Section */}
        <div className="trailer-section">
          <h2>Watch Trailer</h2>
          <iframe src={"https://www.youtube.com/watch?v=AdLoSFylCVQ"} />
        </div>
        {/* Details Section */}
        <div className="details-section">
          <h2>Overview</h2>
          <p>{movie.Plot || "No description available."}</p>
          <div className="movie-info">
            <strong>Director:</strong> {movie.Director || "Unknown"}
          </div>
          <div className="movie-info">
            <strong>Running Time:</strong> {movie.Runtime || "Unknown"}
          </div>
          <div className="movie-info">
            <strong>Release Date:</strong> {movie.Released || "Unknown"}
          </div>
          <div className="movie-info">
            <strong>Cast:</strong> {movie.Actors || "Unknown"}
          </div>
          <button onClick={openModal} className="btn-ticket">
            Beli Tiket Sekarang
          </button>
        </div>
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={closeModal}
          >
            <div
              className="bg-stone-900 rounded-lg shadow-lg w-3/4 max-w-4xl p-6"
              onClick={(e) => e.stopPropagation()} // Mencegah penutupan modal saat area dalam diklik
            >
              <h2 className="text-2xl font-bold mb-4 text-center">Theater</h2>

              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-stone-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-40 object-cover rounded-md mb-4"
                    />
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <Link
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 hover:underline mt-2 block"
                    >
                      Visit Website
                    </Link>
                  </div>
                ))}
              </div>

              {/* Tombol Close */}
              <div className="text-center mt-6">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Poster Section */}
        <div className="poster-section">
          <h3>Posters</h3>
          <div className="poster-grid">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/100x150"
              }
              alt="Poster 1"
            />
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/100x150"
              }
              alt="Poster 2"
            />
          </div>
        </div>
      </section>
    </>
  );
}
