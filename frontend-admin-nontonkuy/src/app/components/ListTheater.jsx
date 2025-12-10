"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function ListTheater() {
  const [theaters, setTheaters] = useState([]);
  const [editingTheater, setEditingTheater] = useState(null);
  const [formData, setFormData] = useState({
    name_theater1: "",
    name_theater2: "",
    name_theater3: "",
    foto_theater1: null,
    foto_theater2: null,
    foto_theater3: null,
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchTheaters();
  }, []);

  const fetchTheaters = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await api.get("/theaters", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTheaters(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch theaters:", error);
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

  const handleEdit = (theater) => {
    setEditingTheater(theater.id);
    setFormData({
      name_theater1: theater.name_theater1 || "",
      name_theater2: theater.name_theater2 || "",
      name_theater3: theater.name_theater3 || "",
      foto_theater1: null,
      foto_theater2: null,
      foto_theater3: null,
    });
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }

    if (!confirm("Are you sure you want to delete this theater?")) return;

    try {
      await api.delete(`/theaters/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Theater deleted successfully");
      fetchTheaters();
    } catch (error) {
      console.error("Error deleting theater:", error);
      alert("Failed to delete theater");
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
    data.append("name_theater1", formData.name_theater1);
    data.append("name_theater2", formData.name_theater2);
    data.append("name_theater3", formData.name_theater3);
    if (formData.foto_theater1) data.append("foto_theater1", formData.foto_theater1);
    if (formData.foto_theater2) data.append("foto_theater2", formData.foto_theater2);
    if (formData.foto_theater3) data.append("foto_theater3", formData.foto_theater3);

    try {
      if (editingTheater) {
        await api.put(`/theaters/${editingTheater}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Theater updated successfully");
      } else {
        await api.post("/theaters/add", data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Theater added successfully");
      }

      setFormData({
        name_theater1: "",
        name_theater2: "",
        name_theater3: "",
        foto_theater1: null,
        foto_theater2: null,
        foto_theater3: null,
      });
      setEditingTheater(null);
      fetchTheaters();
    } catch (error) {
      console.error("Error saving theater:", error);
      alert("Failed to save theater");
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
        {editingTheater ? "Edit Theater" : "Add New Theater"}
      </h1>

      <form onSubmit={handleSubmit} className="theater-form">
        <div className="form-group">
          <label className="block mb-2">Theater Name 1</label>
          <input
            type="text"
            name="name_theater1"
            placeholder="Theater Name 1"
            value={formData.name_theater1 || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater Name 2</label>
          <input
            type="text"
            name="name_theater2"
            placeholder="Theater Name 2"
            value={formData.name_theater2 || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater Name 3</label>
          <input
            type="text"
            name="name_theater3"
            placeholder="Theater Name 3"
            value={formData.name_theater3 || ""}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater Photo 1</label>
          <input
            type="file"
            name="foto_theater1"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater Photo 2</label>
          <input
            type="file"
            name="foto_theater2"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater Photo 3</label>
          <input
            type="file"
            name="foto_theater3"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          {editingTheater ? "Save Changes" : "Add Theater"}
        </button>
      </form>

      <h2 className="text-2xl font-bold mt-8 mb-4">Theater List</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name Theater 1</th>
            <th className="border px-4 py-2">Name Theater 2</th>
            <th className="border px-4 py-2">Name Theater 3</th>
            <th className="border px-4 py-2">Foto Theater 1</th>
            <th className="border px-4 py-2">Foto Theater 2</th>
            <th className="border px-4 py-2">Foto Theater 3</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {theaters.map((theater) => (
            <tr key={theater.id}>
              <td className="border px-4 py-2">{theater.name_theater1}</td>
              <td className="border px-4 py-2">{theater.name_theater2}</td>
              <td className="border px-4 py-2">{theater.name_theater3}</td>
              <td className="border px-4 py-2">
                <img
                  src={`http://localhost:5000/${theater.foto_theater1}`} // URL poster dari backend
                  alt={theater.foto_theater1}
                  className="w-16 h-auto rounded" // Styling opsional
                />
              </td>
              <td className="border px-4 py-2">
                <img
                  src={`http://localhost:5000/${theater.foto_theater2}`} // URL poster dari backend
                  alt={theater.foto_theater2}
                  className="w-16 h-auto rounded" // Styling opsional
                />
              </td>
              <td className="border px-4 py-2">
                <img
                  src={`http://localhost:5000/${theater.foto_theater3}`} // URL poster dari backend
                  alt={theater.foto_theater3}
                  className="w-16 h-auto rounded" // Styling opsional
                />
              </td>
              <td className="border px-4 py-2">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600"
                  onClick={() => handleEdit(theater)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  onClick={() => handleDelete(theater.id)}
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