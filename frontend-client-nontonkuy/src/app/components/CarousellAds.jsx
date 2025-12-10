"use client";

import React, { useState, useEffect } from "react";

const CarouselAds = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = [
    {
      src: "https://asset-2.tstatic.net/tribunnews/foto/bank/images/film-Ambyar-Mak-Byar-Keajaiban-Air-Mata-Wanita-dan-1-Kakak-7-Ponakan-reg.jpg",
      alt: "Slide 1",
    },
    {
      src: "https://cloud.jpnn.com/photo/kaltim/news/normal/2023/01/27/film-adagium-karya-terbaru-sutradara-kondang-rizal-mantovani-ubgl.jpg",
      alt: "Slide 2",
    },
    {
      src: "https://asset.kompas.com/crops/v1qsqamkPMcaBnghxXXlcikTOE4=/0x0:2880x1920/1200x800/data/photo/2024/12/19/67639420ef350.jpg",
      alt: "Slide 3",
    },
    {
      src: "https://hypeabis.id/assets/content/202410210957421729479462_crop.jpg",
      alt: "Slide 4",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl mx-auto pb-10 background-color-grey   ">
      <div className="relative rounded-lg overflow-hidden shadow-lg">
        {/* Carousel Wrapper */}
        <div className="relative h-80 md:h-96">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`${
                index === activeIndex ? "block" : "hidden"
              } duration-700 ease-in-out`}
            >
              <img
                src={slide.src}
                className="object-cover w-full h-full"
                alt={slide.alt}
              />
              {slide.caption && (
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xl font-semibold text-white md:text-2xl dark:text-gray-800">
                  {slide.caption}
                </span>
              )}
            </div>
          ))}
        </div>
        {/* Slider Indicators */}
        <div className="flex absolute bottom-5 left-1/2 z-30 -translate-x-1/2 space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`w-3 h-3 rounded-full ${
                index === activeIndex ? "bg-gray-400" : "bg-gray-300"
              } hover:bg-gray-400 focus:outline-none transition`}
              onClick={() => setActiveIndex(index)}
            ></button>
          ))}
        </div>
        {/* Slider Controls */}
        <button
          type="button"
          className="flex absolute top-1/2 left-3 z-40 items-center justify-center w-10 h-10 bg-gray-200/50 rounded-full hover:bg-gray-300 focus:outline-none transition"
          onClick={prevSlide}
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          type="button"
          className="flex absolute top-1/2 right-3 z-40 items-center justify-center w-10 h-10 bg-gray-200/50 rounded-full hover:bg-gray-300 focus:outline-none transition"
          onClick={nextSlide}
        >
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CarouselAds;
