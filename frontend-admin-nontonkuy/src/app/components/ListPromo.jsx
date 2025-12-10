"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function ListPromo() {
  const [films, setFilms] = useState([]);
  const [editingPromo, setEditingPromo] = useState(null);
  const [formData, setFormData] = useState({
    slide1: null,
    slide2: null,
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
      const response = await api.get("/promos/", {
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
    setEditingPromo(film.id);
    setFormData({
      slide1: null,
      slide2: null,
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
      await api.delete(`/promos/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Film deleted successfully");
      fetchFilms();
    } catch (error) {
      console.error("Error deleting slide:", error);
      alert("Failed to delete slide");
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
    if (formData.slide1) data.append("slide1", formData.slide1);
    if (formData.slide2) data.append("slide2", formData.slide2);

    try {
      if (editingPromo) {
        await api.put(`/promos/${editingPromo}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Promo updated successfully");
      } else {
        await api.post("/promos/", data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Promo added successfully");
      }

      setFormData({
        slide1: null,
        slide2: null,
      });
      setEditingPromo(null);
      fetchFilms();
    } catch (error) {
      console.error("Error saving promo:", error);
      alert("Failed to save promo");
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
        {editingPromo ? "Edit Promo" : "Add New Promo"}
      </h1>

      <form onSubmit={handleSubmit} className="film-form">
        <div className="form-group">
          <label className="block mb-2">Slide 1</label>
          <input
            type="file"
            name="slide1"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Slide 2</label>
          <input
            type="file"
            name="slide2"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          {editingPromo ? "Save Changes" : "Add Promo"}
        </button>
      </form>

      <h2 className="text-2xl font-bold mt-8 mb-4">Promo List</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Slide 1</th>
            <th className="border px-4 py-2">Slide 2</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {films.map((film) => (
            <tr key={film.id}>
              <td className="border px-4 py-2">
                {film.slide1 ? (
                  <img
                    src={`http://localhost:5000/${film.slide1}`}
                    alt="Slide 1"
                    className="h-16 w-auto object-contain"
                  />
                ) : (
                  "No Slide 1"
                )}
              </td>
              <td className="border px-4 py-2">
                {film.slide2 ? (
                  <img
                    src={`http://localhost:5000/${film.slide2}`}
                    alt="Slide 2"
                    className="h-16 w-auto object-contain"
                  />
                ) : (
                  "No Slide 2"
                )}
              </td>
              <td className="border px-4 py-2">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600"
                  onClick={() => handleEdit(film)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  onClick={() => handleDelete(film.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
