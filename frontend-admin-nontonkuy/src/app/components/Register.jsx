"use client";
import { useState } from "react";
import api from "../utils/api";
import "../image/title.css";

export default function RegisterForm() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const response = await api.post("/api/register", formData);
      setMessage(response.data.message || "Registration successful!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="max-w-sm mx-auto pt-16 mt-5">
        <div className="min-h-96 px-8 py-6 mt-4 text-left bg-white dark:bg-gray-900 rounded-xl shadow-lg">
          <div className="flex flex-col justify-center items-center h-full select-none">
            <div className="flex flex-col items-center justify-center gap-2 mb-8">
              <div id="page">
                <div id="container">
                  <div id="ring"></div>
                  <div id="ring"></div>
                  <div id="ring"></div>
                  <div id="ring"></div>
                  <div id="h3">Register Account</div>
                </div>
              </div>
              {message && <p className="mb-4 text-center">{message}</p>}
              <span className="m-0 text-xs max-w-[90%] text-center text-[#191919]">
                Get started with admin nontonkuy, just start section and enjoy
                experience.
              </span>
            </div>
          </div>
          <div className="mb-4">
            <label
              htmlFor="username"
              className="font-semibold text-xs text-black"
            >
              {" "}
              Your Username:
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full border rounded px-2 py-1"
              required
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="password"
              className="font-semibold text-xs text-black"
            >
              Your Password:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border rounded px-5 py-1"
              required
            />
          </div>
          <button
            type="submit"
            className="py-1 px-8 bg-red-500 hover:bg-red-800 focus:ring-offset-red-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
}
