import { useState } from "react";

const MultiProgressBar = () => {
  const [values, setValues] = useState([30, 60, 90]);
  const avg =
    values.reduce((a, b) => a + b, 0) / values.length;

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-lg font-semibold mb-4">
        📊 Progress Tracker
      </h2>

      {values.map((v, i) => (
        <input
          key={i}
          type="number"
          value={v}
          className="w-full border rounded px-3 py-1 mb-2"
          onChange={(e) => {
            const arr = [...values];
            arr[i] = Number(e.target.value);
            setValues(arr);
          }}
        />
      ))}

      <div className="h-4 bg-gray-200 rounded mt-3">
        <div
          className={`h-4 rounded ${
            avg < 40 ? "bg-red-500" : "bg-blue-600"
          }`}
          style={{ width: `${avg}%` }}
        />
      </div>
    </div>
  );
};

export default MultiProgressBar;
