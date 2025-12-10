"use client";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/navigation";
import Loader from "../loading";
import Alert from "./alert";

export default function PromoForm() {
  const [promos, setPromos] = useState([]);
  const [formData, setFormData] = useState({
    slide1: null,
    slide2: null,
  });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Fetch promos when component mounts
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/pages/Login");
      return;
    }

    api
      .get("/promos", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setPromos(response.data);
        setLoading(false);
      })
      .catch(() => {
        router.push("/pages/Login");
      });
  }, [router]);

  const handleInputChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] }); // Save the file object to the state
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to log in first.");
      return;
    }

    // Create a FormData object to send files and data
    const promoData = new FormData();
    promoData.append("slide1", formData.slide1);
    promoData.append("slide2", formData.slide2);

    api
      .post("/promos", promoData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        alert("Promo added successfully");
        setPromos([...promos, response.data]); // Update promo list
        setFormData({ slide1: null, slide2: null }); // Reset form
      })
      .catch((error) => {
        console.error("Error:", error.response?.data || error.message);
        alert("Failed to add promo");
      });
  };

  if (loading) {
    return ( <div className="text-center mt-20"><Alert /><Loader /></div> )
  }
  return (
    <div>
      {/* Main Content */}
      <div className="main-content">
        <h2>Add New Promo</h2>
        <form className="promo-form" onSubmit={handleSubmit}>
          {/* Upload Promo Slider Section */}
          <div className="form-group">
            <label htmlFor="slide_1">Add Slide 1:</label>
            <input
              type="file"
              id="slide1"
              name="slide1"
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="slide_2">Add Slide 2:</label>
            <input
              type="file"
              id="slide2"
              name="slide2"
              onChange={handleInputChange}
              required
            />
          </div>
          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Upload Promo Slides
          </button>
        </form>
      </div>
    </div>
  );
}
