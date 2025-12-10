"use client";
import Link from "next/link";
import MovieCarousel from "./components/CarousellHeroContent";
import MovieGrid from "./components/NowShowing";
import ComingSoon from "./components/ComingSoon";
import NewReleases from "./components/NewRellease";
import CarouselAds from "./components/CarousellAds";
import CarouselAds2 from "./components/CarousellAds2";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <MovieCarousel />

      {/* Now Showing Section */}
      <Link href="/pages/now-showing" className="anchor">
        <h2 className="section-title">Now Showing</h2>
      </Link>
      <MovieGrid />

      {/* Coming Soon Section */}
      <h2 className="section-title">Coming Soon</h2>
      <ComingSoon />

      {/* New Releases Section */}
      <NewReleases />

      <div>
        <div className="ads">
          <CarouselAds />
          <CarouselAds2 />
        </div>

        <footer>
          <div className="bg-stone-900 py-4 text-gray-400">
            <div className="container px-4 mx-auto">
              <div className="-mx-4 flex flex-wrap justify-between">
                <div className="px-4 my-4 w-full xl:w-1/5">
                  <Link href="/" className="logo">
                    NontonKuy
                  </Link>
                  <p className="text-justify">
                    NontonKuy is your go-to source for the latest film news,
                    reviews, and recommendations. Whether you're looking for
                    upcoming releases, in-depth movie reviews, or curated lists
                    based on your favorite genres, NontonKuy provides you with
                    all the information you need. Stay updated with the world of
                    cinema and discover your next favorite movie right here on
                    NontonKuy.
                  </p>
                </div>
                <div className="px-4 my-4 w-full sm:w-auto">
                  <div>
                    <h2 className="inline-block text-2xl pb-4 mb-4 border-b-4 border-red-600">
                      Company
                    </h2>
                  </div>
                  <ul className="leading-8">
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">About Us</p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">Terms & Conditions</p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">Privacy Policy</p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">Contact Us</p>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="px-4 my-4 w-full sm:w-auto">
                  <div>
                    <h2 className="inline-block text-2xl pb-4 mb-4 border-b-4 border-red-600">
                      Blog
                    </h2>
                  </div>
                  <ul className="leading-8">
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">
                          Top 10 Must-Watch Movies on NontonKuy
                        </p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">
                          How to Choose Your Next Movie
                        </p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">
                          Why NontonKuy is the Best Streaming Platform
                        </p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">
                          Exploring Genres on NontonKuy
                        </p>
                      </Link>
                    </li>
                    <li>
                      <Link href="#">
                        <p className="hover:text-red-400">See More</p>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="px-4 my-4 w-full sm:w-auto xl:w-1/5">
                  <div>
                    <h2 className="inline-block text-2xl pb-4 mb-4 border-b-4 border-red-600">
                      Connect With Us
                    </h2>
                  </div>
                  <div className="flex space-x-2">
                    <Link href="#">
                      <p className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full hover:text-red-400 hover:border-redz-400">
                        <svg
                          className="w-4 h-4 fill-current"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 320 512"
                        >
                          <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
                        </svg>
                      </p>
                    </Link>
                    <Link href="#">
                      <p className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full hover:text-red-400 hover:border-red-400">
                        <svg
                          className="w-4 h-4 fill-current"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 512 512"
                        >
                          <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z" />
                        </svg>
                      </p>
                    </Link>
                    <Link href="#">
                      <p className="inline-flex items-center justify-center h-8 w-8 border border-gray-100 rounded-full hover:text-red-400 hover:border-blue-400">
                        <svg
                          className="w-4 h-4 fill-current"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 448 512"
                        >
                          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.8c-41.5 0-75.5-33.9-75.5-75.5s33.9-75.5 75.5-75.5 75.5 33.9 75.5 75.5-33.9 75.5-75.5 75.5z" />
                          <path d="M396.7 32h-345C35.8 32 0 67.8 0 112.5v287.1c0 44.7 35.8 80.5 79.5 80.5h345c43.7 0 79.5-35.8 79.5-80.5V112.5c0-44.7-35.8-80.5-79.5-80.5zm32.3 340.6c0 39.2-31.8 70.9-70.9 70.9H70.9c-39.2 0-70.9-31.8-70.9-70.9V112.5c0-39.2 31.8-70.9 70.9-70.9h287.1c39.2 0 70.9 31.8 70.9 70.9v260.1z" />
                        </svg>
                      </p>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-zinc-900 text-center py-4 text-white">
            <p>&copy; 2025 NontonKuy. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
