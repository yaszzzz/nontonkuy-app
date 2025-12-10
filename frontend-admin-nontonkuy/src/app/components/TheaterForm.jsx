"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function TheaterForm() {
  const [formData, setFormData] = useState({
    name_theater1: "",
    name_theater2: "",
    name_theater3: "",
    foto_theater1: "",
    foto_theater2: "",
    foto_theater3: "",
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    setLoading(false);
  }, [router]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
  
    if (e.target.type === "file") {
      setFormData({ ...formData, [name]: files[0] }); // Simpan file
    } else {
      setFormData({ ...formData, [name]: value }); // Simpan teks
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }
    const data = new FormData();
    data.append("name_theater1",formData.name_theater1);
    data.append("name_theater2",formData.name_theater2);
    data.append("name_theater3",formData.name_theater3);
    data.append("foto_theater1",formData.foto_theater1);
    data.append("foto_theater2",formData.foto_theater2);
    data.append("foto_theater3",formData.foto_theater3);


    api
      .post(
        "/theaters/add",data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      )
      .then(() => {
        alert("Theater added successfully");
        setFormData({
            name_theater1: "",
            name_theater2: "",
            name_theater3: "",
            foto_theater1: "",
            foto_theater2: "",
            foto_theater3: "",
        });
      })
      .catch((error) => {
        console.error("Error:", error.response?.data || error.message);
        alert("Failed to add theater");
      });
  };

  if (loading) {
    return ( <div className="text-center mt-20"><Alert /><Loader /></div> )
  }

  return (
    <div className="main-content">
      <h2 className="text-2xl font-bold mb-4">Add New Theater</h2>
      <form className="teater-form" onSubmit={handleSubmit}>
        {/* Add Theater Section */}
        <div className="form-group">
          <label htmlFor="theater1" className="block mb-2 font-medium">
            Add Theater 1:
          </label>
          <input
            type="text"
            id="theater1"
            name="name_theater1"
            placeholder="Theater 1"
            value={formData.name_theater1}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="theater1" className="block mb-2 font-medium">
            Foto Theater 1:
          </label>
          <input
            type="file"
            id="foto_theater1"
            name="foto_theater1"
            placeholder="Theater 1"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="theater2" className="block mb-2 font-medium">
            Add Theater 2:
          </label>
          <input
            type="text"
            id="theater2"
            name="name_theater2"
            placeholder="Theater 2"
            value={formData.name_theater2}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="theater1" className="block mb-2 font-medium">
            Foto Theater 2:
          </label>
          <input
            type="file"
            id="foto_theater2"
            name="foto_theater2"
            placeholder="Theater 2"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="theater3" className="block mb-2 font-medium">
            Add Theater 3:
          </label>
          <input
            type="text"
            id="theater3"
            name="name_theater3"
            placeholder="Theater 3"
            value={formData.name_theater3}
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="theater1" className="block mb-2 font-medium">
            Foto Theater 3:
          </label>
          <input
            type="file"
            id="foto_theater3"
            name="foto_theater3"
            placeholder="Theater 3"
            onChange={handleInputChange}
            className="border px-3 py-2 w-full"
            required
          />
        </div>
        {/* Submit Button */}
        <button
          type="submit"
          className="submit-btn bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Add Theaters
        </button>
      </form>
    </div>
  );
}
