import { useContext } from "react";
import Builder from "../components/Builder";
import Preview from "../components/Preview";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

export default function Home() {
    const { user, logout } = useContext(AuthContext);
    const { dark, setDark } = useContext(ThemeContext);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 dark:from-gray-900 dark:via-gray-800 dark:to-black p-6">

            {/* 🔥 NAVBAR */}
            <div className="flex justify-between items-center mb-6 backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 p-4 rounded-2xl shadow-xl border">

                <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                    🚀 Smart Form Builder
                </h1>

                <div className="flex items-center gap-3">

                    <span className="text-sm bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full">
                        👋 {user?.name}
                    </span>

                    <button
                        onClick={() => setDark(!dark)}
                        className="px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:scale-105 transition"
                    >
                        🌙
                    </button>

                    <Link
                        to="/dashboard"
                        className="px-4 py-1 rounded-full bg-black text-white hover:scale-105 transition"
                    >
                        Dashboard
                    </Link>

                    <button
                        onClick={logout}
                        className="px-4 py-1 rounded-full bg-red-500 text-white hover:scale-105 transition"
                    >
                        Logout
                    </button>

                </div>
            </div>

            {/* 🔥 MAIN GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 🛠 BUILDER */}
                <div className="backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 p-6 rounded-2xl shadow-xl border hover:scale-[1.01] transition">

                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        🛠 Builder
                    </h2>

                    <Builder />
                </div>

                {/* 👁 PREVIEW */}
                <div className="backdrop-blur-lg bg-white/70 dark:bg-gray-800/70 p-6 rounded-2xl shadow-xl border hover:scale-[1.01] transition">

                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        👁 Preview
                    </h2>

                    <Preview />
                </div>

            </div>
        </div>
    );
}