"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function ListSchedule() {
  const [schedules, setSchedules] = useState([]);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [formData, setFormData] = useState({
    film_name: "",
    theme: "",
    time1: "",
    time2: "",
    time3: "",
    theater1: "",
    theater2: "",
    theater3: "",
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [films, setFilms] = useState([]);

  useEffect(() => {
    fetchSchedules();
    fetchFilms();
  }, []);

  const fetchFilms = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await api.get("/films/add", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFilms(response.data); // Asumsikan response.data adalah array film
    } catch (error) {
      console.error("Failed to fetch films:", error);
      alert("Failed to fetch films. Please try again.");
    }
  };
  

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await api.get("/schedules/add", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSchedules(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch schedules:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule.id);
    setFormData({
      film_name: schedule.film_name || "",
      theme: schedule.theme || "",
      time1: schedule.time1 || "",
      time2: schedule.time2 || "",
      time3: schedule.time3 || "",
      theater1: schedule.theater1 || "",
      theater2: schedule.theater2 || "",
      theater3: schedule.theater3 || "",
    });
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }

    if (!confirm("Are you sure you want to delete this schedule?")) return;

    try {
      await api.delete(`/schedules/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Schedule deleted successfully");
      fetchSchedules();
    } catch (error) {
      console.error("Error deleting schedule:", error);
      alert("Failed to delete schedule");
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  const token = localStorage.getItem("token");
  if (!token) {
    alert("You need to log in first.");
    return;
  }

  // Sanitasi data untuk memastikan nilai kosong menjadi null
  const sanitizedData = {
    ...formData,
    time1: formData.time1 || null,
    time2: formData.time2 || null,
    time3: formData.time3 || null,
  };

  try {
    // Melakukan POST data ke endpoint
    await api.post("/schedules/add", sanitizedData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    alert("Schedule added successfully");

    // Reset form setelah berhasil submit
    setFormData({
      film_name: "",
      theme: "",
      time1: "",
      time2: "",
      time3: "",
      theater1: "",
      theater2: "",
      theater3: "",
    });
  } catch (error) {
    console.error("Error adding schedule:", error.response?.data || error.message);
    alert("Failed to add schedule");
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
        {editingSchedule ? "Edit Schedule" : "Add New Schedule"}
      </h1>

      <form onSubmit={handleSubmit} className="schedule-form">
        <div className="form-group">
          <label className="block mb-2">Film Name</label>
          <select
            name="film_name"
            value={formData.film_name}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          >
            <option value="">Select Film</option>
            {films.map((film) => (
              <option key={film.id} value={film.title}>
                {film.title}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="block mb-2">Theme</label>
          <input
            type="text"
            name="theme"
            placeholder="Theme"
            value={formData.theme}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Time 1</label>
          <input
            type="time"
            name="time1"
            placeholder="Time 1"
            value={formData.time1}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Time 2</label>
          <input
            type="time"
            name="time2"
            placeholder="Time 2"
            value={formData.time2}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Time 3</label>
          <input
            type="time"
            name="time3"
            placeholder="Time 3"
            value={formData.time3}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater 1</label>
          <input
            type="text"
            name="theater1"
            placeholder="Theater 1"
            value={formData.theater1}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater 2</label>
          <input
            type="text"
            name="theater2"
            placeholder="Theater 2"
            value={formData.theater2}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <div className="form-group">
          <label className="block mb-2">Theater 3</label>
          <input
            type="text"
            name="theater3"
            placeholder="Theater 3"
            value={formData.theater3}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
          />
        </div>
        <button
          type="submit"
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          {editingSchedule ? "Save Changes" : "Add Schedule"}
        </button>
      </form>

      <h2 className="text-2xl font-bold mt-8 mb-4">Schedule List</h2>
      <table className="table-auto w-full border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Film Name</th>
            <th className="border px-4 py-2">Theme</th>
            <th className="border px-4 py-2">Theater</th>
            <th className="border px-4 py-2">Time</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map((schedule) => (
            <tr key={schedule.id}>
              <td className="border px-4 py-2">{schedule.film_name}</td>
              <td className="border px-4 py-2">{schedule.theme}</td>
              <td className="border px-4 py-2">
                <div>Theater 1: {schedule.theater1_name || "N/A"}</div>
                <div>Theater 2: {schedule.theater2_name || "N/A"}</div>
                <div>Theater 3: {schedule.theater3_name || "N/A"}</div>
              </td>
              <td className="border px-4 py-2">
              <div>Time 1: {schedule.time1 || "N/A"}</div>
                <div>Time 2: {schedule.time2 || "N/A"}</div>
                <div>Time 3: {schedule.time3 || "N/A"}</div>
              </td>
              <td className="border px-4 py-2">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600"
                  onClick={() => handleEdit(schedule)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  onClick={() => handleDelete(schedule.id)}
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
