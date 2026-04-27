import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { fields } = useContext(FormContext);

  // 🔥 Stats
  const totalFields = fields.length;
  const requiredFields = fields.filter((f) => f.required).length;
  const optionalFields = totalFields - requiredFields;

  const data = [
    { name: "Total", value: totalFields },
    { name: "Required", value: requiredFields },
    { name: "Optional", value: optionalFields },
  ];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-900 dark:to-black text-black dark:text-white">

      {/* 🔥 Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📊 Dashboard</h1>

        <Link
          to="/"
          className="px-4 py-1 bg-black text-white rounded-full"
        >
          ← Back
        </Link>
      </div>

      {/* 🔥 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow text-center">
          <h3 className="text-sm text-gray-500">Total Fields</h3>
          <p className="text-2xl font-bold">{totalFields}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow text-center">
          <h3 className="text-sm text-gray-500">Required</h3>
          <p className="text-2xl font-bold text-green-500">
            {requiredFields}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow text-center">
          <h3 className="text-sm text-gray-500">Optional</h3>
          <p className="text-2xl font-bold text-purple-500">
            {optionalFields}
          </p>
        </div>

      </div>

      {/* 🔥 Chart */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">

        <h2 className="mb-4 font-semibold">Form Analytics</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>

      </div>
    </div>
  );
}