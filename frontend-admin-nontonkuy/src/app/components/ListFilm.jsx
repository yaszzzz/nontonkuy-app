"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function ListFilm() {
  const [films, setFilms] = useState([]);
  const [editingFilm, setEditingFilm] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    poster_file: null,
    trailer_file: null,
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
    fetchFilms();
  }, []);

  const fetchFilms = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await api.get("/films/add", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFilms(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch films:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (e.target.type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleCheckboxChange = (e) => {
    setFormData({ ...formData, showing: e.target.checked });
  };

  const handleEdit = (film) => {
    setEditingFilm(film.id);
    setFormData({
      title: film.title || "",
      genre: film.genre || "",
      poster_file: null,
      trailer_file: null,
      overview: film.overview || "",
      director: film.director || "",
      writer: film.writer || "",
      release_date: film.release_date || "",
      cast_film: film.cast_film || "",
      running_time: film.running_time || "",
      showing: film.showing || false,
      detail: film.detail || "",
    });
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }

    if (!confirm("Are you sure you want to delete this film?")) return;

    try {
      await api.delete(`/films/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Film deleted successfully");
      fetchFilms();
    } catch (error) {
      console.error("Error deleting film:", error);
      alert("Failed to delete film");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("genre", formData.genre);
    if (formData.poster_file) data.append("poster_file", formData.poster_file);
    if (formData.trailer_file)
      data.append("trailer_file", formData.trailer_file);
    data.append("overview", formData.overview);
    data.append("director", formData.director);
    data.append("writer", formData.writer);
    data.append("release_date", formData.release_date);
    data.append("cast_film", formData.cast_film);
    data.append("running_time", formData.running_time);
    data.append("showing", formData.showing);
    data.append("detail", formData.detail);

    try {
      if (editingFilm) {
        await api.put(`/films/${editingFilm}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Film updated successfully");
      } else {
        await api.post("/films/add", data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Film added successfully");
      }

      setFormData({
        title: "",
        genre: "",
        poster_file: null,
        trailer_file: null,
        overview: "",
        director: "",
        writer: "",
        release_date: "",
        cast_film: "",
        running_time: "",
        showing: false,
        detail: "",
      });
      setEditingFilm(null);
      fetchFilms();
    } catch (error) {
      console.error("Error saving film:", error);
      alert("Failed to save film");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20">
        <Alert />
        <Loader />
      </div>
    );
  }

  return (
    <div className="main-content">
      <h1 className="text-2xl font-bold mb-4">
        {editingFilm ? "Edit Film" : "Add New Film"}
      </h1>

      <form onSubmit={handleSubmit} className="film-form">
        <div className="form-group">
          <label className="block mb-2">Film Title</label>
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title || ""}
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
            placeholder="Genre"
            value={formData.genre || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Poster File</label>
          <input
            type="file"
            name="poster_file"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Trailer File</label>
          <input
            type="file"
            name="trailer_file"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Overview</label>
          <textarea
            name="overview"
            placeholder="Overview"
            value={formData.overview || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Director</label>
          <input
            type="text"
            name="director"
            placeholder="Director"
            value={formData.director || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Writer</label>
          <input
            type="text"
            name="writer"
            placeholder="Writer"
            value={formData.writer || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Release Date</label>
          <input
            type="date"
            name="release_date"
            value={formData.release_date || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Cast Film</label>
          <input
            type="text"
            name="cast_film"
            placeholder="Cast Film"
            value={formData.cast_film || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Running Time</label>
          <input
            type="text"
            name="running_time"
            placeholder="Running Time"
            value={formData.running_time || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="mb-4">
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              name="showing"
              checked={formData.showing || false}
              onChange={handleCheckboxChange}
              className="mr-2"
            />
            Showing
          </label>
        </div>
        <div className="form-group">
          <label className="block mb-2">Detail</label>
          <textarea
            name="detail"
            placeholder="Detail"
            value={formData.detail || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          {editingFilm ? "Save Changes" : "Add Film"}
        </button>
      </form>

      <h2 className="text-2xl font-bold mt-8 mb-4">Film List</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Poster</th>
            <th className="border px-4 py-2">Title</th>
            <th className="border px-4 py-2">Genre</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {films.map((film) => (
            <tr key={film.id}>
              <td className="border px-4 py-2">
                <img
                  src={`http://localhost:5000/${film.poster_file}`} 
                  alt={film.title}
                  className="w-16 h-auto rounded"
                />
              </td>
              <td className="border px-4 py-2">{film.title}</td>
              <td className="border px-4 py-2">{film.genre}</td>
              <td className="border px-4 py-2">
                <div className="flex gap-2">
                  <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={() => handleEdit(film)}>
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    onClick={() => handleDelete(film.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
