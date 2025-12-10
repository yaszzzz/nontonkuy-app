"use client";

import { useState } from "react";
import styles from "../../styles/TheatersPage.module.css";
import Link from "next/link";

export default function Theaters() {
  const theaters = [
    {
      name: "XXI Solo Paragon",
      photo:
        "https://lh3.googleusercontent.com/p/AF1QipNUD7dZo2AjVWibpHCgOlDwLQ1D3hRo7afw03GA=s1360-w1360-h1020",
      website:
        "https://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKASOPA&movie_id=",
    },
    {
      name: "Platinum Cineplex Pakuwon Mall Solo Baru",
      photo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_wDiBh4dxjxr1tdnBOSt37M5VOEwrrEl8kA&s",
      website: "https://www.platinumcineplex.co.id/",
    },
    {
      name: "XXI Solo Grand Mall",
      photo:
        "https://jadwalnonton.com/data/upload/movies/2017/grand-mall-xxi-solo.jpg",
      website:
        "https://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKAGRAN&movie_id=",
    },
    {
      name: "XXI Solo Square",
      photo:
        "https://asset-2.tstatic.net/solo/foto/bank/images/bioskop-xxi-solo-paragon-buka-lagi.jpg",
      website:
        "https://www.21cineplex.comhttps://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKASOSQ&movie_id=",
    },
    {
      name: "Cinemas Transmart Solo",
      photo:
        "https://s3.ap-southeast-1.amazonaws.com/cdn.orbit/wp-content/uploads/2021/12/28172115/covtraso-1.jpg",
      website: "https://www.cgv.id/en/schedule/cinema/041",
    },
    {
      name: "The Park Cinema XXI",
      photo:
        "https://asset-2.tstatic.net/solo/foto/bank/images/edung-bioskop-xxi-di-the-park-mall-solo-baru-kecamatan-grogol-kab.jpg",
      website:
        "https://m.21cineplex.com/gui.schedule.php?sid=&find_by=1&cinema_id=SKATHPA&movie_id=",
    },
  ];

  const advertisementSrc =
    "https://web3.21cineplex.com/mobile-banner/Cinebook%20msite%20_LebihASIK%20resize.jpg";

  const [selectedTheater, setSelectedTheater] = useState(null);

  const handleCloseModal = () => {
    setSelectedTheater(null);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Theaters in Surakarta</h1>
        <p>
          Discover the best movie theaters in Surakarta for the ultimate viewing
          experience.
        </p>
      </header>

      {/* Theater Grid */}
      <div className={styles.grid}>
        {theaters.map((theater, index) => (
          <div
            className={styles.card}
            key={index}
            onClick={() => setSelectedTheater(theater)}
          >
            <img src={theater.photo} alt={theater.name} />
            <h3>{theater.name}</h3>
          </div>
        ))}
      </div>

      {/* Advertisement */}
      <div className={styles.advertisement}>
        <img src={advertisementSrc} alt="Advertisement" />
      </div>

      {/* Modal */}
      {selectedTheater && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={handleCloseModal}>
              &times;
            </button>
            <img src={selectedTheater.photo} alt={selectedTheater.name} />
            <h2>{selectedTheater.name}</h2>
            <Link
              href={selectedTheater.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Website
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
