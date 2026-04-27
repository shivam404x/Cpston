import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogin = () => {
    if (!name.trim()) return;
    login(name);
    nav("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 dark:from-gray-900 dark:to-black">

      {/* Card */}
      <div className="backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 p-8 rounded-2xl shadow-2xl border w-[300px]">

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6">
          🔐 Welcome Back
        </h2>

        {/* Input */}
        <input
          className="w-full border p-2 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-400 outline-none dark:bg-gray-900 dark:text-white"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-lg shadow hover:scale-105 transition"
        >
          Login
        </button>

        {/* Hint */}
        <p className="text-xs text-center text-gray-500 mt-4">
          Enter any name to continue
        </p>
      </div>
    </div>
  );
}