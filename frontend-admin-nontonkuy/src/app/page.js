"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="body-home flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-white">Welcome to Film Admin App</h1>
      <p className="text-white mb-6">Please login or register to access the admin.</p>

      <div className="flex gap-4">
        <Link href="/pages/Login">
          <p className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Login
          </p>
        </Link>
        <Link href="/pages/register">
          <p className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            Register
          </p>
        </Link>
      </div>
    </div>
  );
}
