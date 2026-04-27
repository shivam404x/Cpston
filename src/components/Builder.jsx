import { useContext } from "react";
import { FormContext } from "../context/FormContext";

export default function Builder() {
  const { fields, setFields } = useContext(FormContext);

  const addField = (type) => {
    const newField = {
      id: Date.now(),
      type,
      label: `${type} field`,
      required: false,
      options: ["Option 1", "Option 2"],
    };
    setFields([...fields, newField]);
  };

  const deleteField = (id) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  const moveUp = (index) => {
    if (index === 0) return;
    const newFields = [...fields];
    [newFields[index - 1], newFields[index]] =
      [newFields[index], newFields[index - 1]];
    setFields(newFields);
  };

  const moveDown = (index) => {
    if (index === fields.length - 1) return;
    const newFields = [...fields];
    [newFields[index + 1], newFields[index]] =
      [newFields[index], newFields[index + 1]];
    setFields(newFields);
  };

  return (
    <div>
      <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
        🛠 Form Builder
      </h2>

      {/* 🔥 Add Buttons */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => addField("text")}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
        >
          Text
        </button>

        <button
          onClick={() => addField("email")}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
        >
          Email
        </button>

        <button
          onClick={() => addField("dropdown")}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full shadow hover:scale-105 transition"
        >
          Dropdown
        </button>
      </div>

      {/* Empty State */}
      {fields.length === 0 && (
        <p className="text-gray-400 text-sm">No fields added yet...</p>
      )}

      {/* 🔥 Fields */}
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="p-4 rounded-2xl mb-4 bg-white dark:bg-gray-800 shadow-lg border hover:shadow-xl transition"
        >
          {/* 🔹 Top Row */}
          <div className="flex items-center gap-3 flex-wrap">

            {/* Label */}
            <input
              className="border p-2 rounded-lg w-48 focus:ring-2 focus:ring-indigo-400 outline-none dark:bg-gray-900 dark:text-white"
              value={field.label}
              onChange={(e) => {
                const updated = fields.map((f) =>
                  f.id === field.id
                    ? { ...f, label: e.target.value }
                    : f
                );
                setFields(updated);
              }}
            />

            {/* Required */}
            <label className="flex items-center gap-1 text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
              <input
                type="checkbox"
                checked={field.required}
                onChange={() => {
                  const updated = fields.map((f) =>
                    f.id === field.id
                      ? { ...f, required: !f.required }
                      : f
                  );
                  setFields(updated);
                }}
              />
              Required
            </label>

            {/* Move Buttons */}
            <div className="flex gap-1">
              <button
                onClick={() => moveUp(index)}
                className="bg-gray-200 px-2 rounded hover:bg-gray-300"
              >
                ⬆️
              </button>

              <button
                onClick={() => moveDown(index)}
                className="bg-gray-200 px-2 rounded hover:bg-gray-300"
              >
                ⬇️
              </button>
            </div>

            {/* Delete */}
            <button
              onClick={() => deleteField(field.id)}
              className="ml-auto text-red-500 hover:text-red-700 text-lg"
            >
              ❌
            </button>
          </div>

          {/* 🔹 Dropdown Options */}
          {field.type === "dropdown" && (
            <div className="mt-4">

              <input
                className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-purple-400 outline-none dark:bg-gray-900 dark:text-white"
                placeholder="Add option & press Enter"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && e.target.value.trim()) {
                    const updated = fields.map((f) =>
                      f.id === field.id
                        ? {
                            ...f,
                            options: [...f.options, e.target.value],
                          }
                        : f
                    );
                    setFields(updated);
                    e.target.value = "";
                  }
                }}
              />

              <div className="flex flex-wrap gap-2 mt-3">
                {field.options.map((opt, i) => (
                  <span
                    key={i}
                    className="bg-gradient-to-r from-purple-400 to-pink-400 text-white text-sm px-3 py-1 rounded-full"
                  >
                    {opt}
                  </span>
                ))}
              </div>

            </div>
          )}
        </div>
      ))}
    </div>
  );
}