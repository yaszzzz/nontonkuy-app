"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Sidebar from "./SideBar";
import Alert from "./alert";

export default function Dashboard() {
  const [films, setFilms] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    poster_file: "",
    trailer_file: "",
    overview: "",
    director: "",
    writer: "",
    release_date: "",
    cast_film: "",
    running_time: "",
    showing: false,
    detail: "",
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    api.get('/films/add', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setFilms(response.data);
        setLoading(false);
      })
      .catch(() => {
        router.push("/pages/Login");
      
      });
  }, [router]);

  const handleInputChange = (e) => {
  const { name, value, files } = e.target;

  if (e.target.type === "file") {
    setFormData({ ...formData, [name]: files[0] }); // Simpan file
  } else {
    setFormData({ ...formData, [name]: value }); // Simpan teks
  }
};


  const handleCheckboxChange = (e) => {
    setFormData({ ...formData, showing: e.target.checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }
  
    const data = new FormData(); // Gunakan FormData
    data.append("title", formData.title);
    data.append("genre", formData.genre);
    data.append("poster_file", formData.poster_file); // Tambahkan file poster
    data.append("trailer_file", formData.trailer_file); // Tambahkan file trailer
    data.append("overview", formData.overview);
    data.append("director", formData.director);
    data.append("writer", formData.writer);
    data.append("release_date", formData.release_date);
    data.append("cast_film", formData.cast_film);
    data.append("running_time", formData.running_time);
    data.append("showing", formData.showing);
    data.append("detail", formData.detail);
  
    api.post("/films/add", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data", // Pastikan header ini ada
        },
      })
      .then(() => {
        alert("Film added successfully");
        setFormData({
          title: "",
          genre: "",
          poster_file: "",
          trailer_file: "",
          overview: "",
          director: "",
          writer: "",
          release_date: "",
          cast_film: "",
          running_time: "",
          showing: false,
          detail: "",
        });
        return api.get("/films/add", {
          headers: { Authorization: `Bearer ${token}` },
        });
      })
      .then((response) => setFilms(response.data))
      .catch((error) => {
        console.error("Error response:", error.response?.data || error.message);
        
      });
  };
  

  if (loading) {
    return ( <div className="text-center mt-20"><Alert />
    <Loader /></div> )
  }

  return (
    <>
    <Sidebar />
    <div className="main-content">
      <h1 className="text-2xl font-bold mb-4">Add New Film</h1>

      <form onSubmit={handleSubmit} className="film-form">
        <div className="form-group">
          <label className="block mb-2">Film Title</label>
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.film_title}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Genre</label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            placeholder="genre"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>

        <div  className="form-group">
        <label className="block mb-2">poster file</label>
        <input
            type="file"
            name="poster_file"
            placeholder="Poster File"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">trailer file</label>
          <input
            type="file"
            name="trailer_file"
            placeholder="Trailer File"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Overview</label>
          <textarea
            name="overview"
            value={formData.overview}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Director</label>
          <input
            type="text"
            name="director"
            value={formData.director}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Writer</label>
          <input
            type="text"
            name="writer"
            value={formData.writer}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Release Date</label>
          <input
            type="date"
            name="release_date"
            value={formData.release_date}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Cast</label>
          <input
            type="text"
            name="cast_film"
            value={formData.cast_film}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Running Time (minutes)</label>
          <input
            type="number"
            name="running_time"
            value={formData.running_time}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
        <label className="block mb-2"></label>
        <textarea
            name="detail"
            placeholder="Detail"
            value={formData.detail}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          ></textarea>
        </div>

        <div className="mb-4">
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              name="showing"
              checked={formData.showing}
              onChange={handleCheckboxChange}
              className="mr-2"
            />
            Showing
          </label>
        </div>
        
        <button
          type="submit"
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Add Film
        </button>
      </form>

      
    </div>
    </>
  );
}
