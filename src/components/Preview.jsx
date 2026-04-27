import { useContext } from "react";
import { FormContext } from "../context/FormContext";

export default function Preview() {
  const { fields } = useContext(FormContext);

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.id} className="p-3 bg-gray-100 dark:bg-gray-700 rounded">

          <label className="block mb-1 font-medium">
            {field.label}
          </label>

          {field.type === "text" && (
            <input className="border p-2 w-full rounded" />
          )}

          {field.type === "email" && (
            <input type="email" className="border p-2 w-full rounded" />
          )}

          {field.type === "dropdown" && (
            <select className="border p-2 w-full rounded">
              {field.options.map((opt, i) => (
                <option key={i}>{opt}</option>
              ))}
            </select>
          )}

        </div>
      ))}
    </div>
  );
}