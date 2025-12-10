"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function ScheduleForm() {
  const [schedules, setSchedules] = useState([]);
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
  const [error, setError] = useState(null); // Untuk menangani error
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
      const response = await api.post("/schedules/add", sanitizedData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 201 || response.status === 200) {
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
      } else {
        console.error("Unexpected response:", response);
        alert("Failed to add schedule: Unexpected server response");
      }
    } catch (error) {
      // Log lebih detail untuk error debugging
      console.error("Error adding schedule:", {
        message: error.message,
        response: error.response?.data || "No response data",
        status: error.response?.status || "Unknown status",
      });

      // Menampilkan pesan error yang lebih spesifik
      const errorMessage =
        error.response?.data?.message ||
        "Failed to add schedule. Please try again.";
      alert(errorMessage);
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
      <h2 className="text-2xl font-bold mb-4">Add New Schedule</h2>
      {error && (
        <div className="mb-4 text-red-600">
          <strong>Error:</strong> {JSON.stringify(error)}
        </div>
      )}
      <form className="schedule-form" onSubmit={handleSubmit}>
        {/* Film Name Section */}
        <div className="form-group mb-4">
          <label htmlFor="filmName" className="block mb-2 font-medium">
            Film Name:
          </label>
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
        {/* Theme Section */}
        <div className="form-group">
          <label htmlFor="theme" className="block mb-2 font-medium">
            Theme:
          </label>
          <input
            type="text"
            id="theme"
            name="theme"
            placeholder="Theme"
            value={formData.theme}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        {/* Time Section */}
        <div className="form-group">
          <label className="block mb-2 font-medium">Add Time:</label>
          <div className="time-options grid grid-cols-3 gap-2">
            <input
              type="time"
              name="time1"
              value={formData.time1}
              onChange={handleInputChange}
              className="border px-3 py-2"
            />
            <input
              type="time"
              name="time2"
              value={formData.time2}
              onChange={handleInputChange}
              className="border px-3 py-2"
            />
            <input
              type="time"
              name="time3"
              value={formData.time3}
              onChange={handleInputChange}
              className="border px-3 py-2"
            />
          </div>
        </div>
        {/* Theater Section */}
        <div className="form-group">
          <label className="block mb-2 font-medium">Add Theater:</label>
          <div className="theater-options grid grid-cols-3 gap-2">
            <input
              type="text"
              name="theater1"
              placeholder="Theater 1"
              value={formData.theater1}
              onChange={handleInputChange}
              className="border px-3 py-2"
            />
            <input
              type="text"
              name="theater2"
              placeholder="Theater 2"
              value={formData.theater2}
              onChange={handleInputChange}
              className="border px-3 py-2"
            />
            <input
              type="text"
              name="theater3"
              placeholder="Theater 3"
              value={formData.theater3}
              onChange={handleInputChange}
              className="border px-3 py-2"
            />
          </div>
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className="submit-btn bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Add Schedule
        </button>
      </form>
    </div>
  );
}
