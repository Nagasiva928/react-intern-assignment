import { useState } from "react";

const items = ["React", "Angular", "Vue", "Svelte"];

const SearchList = () => {
  const [q, setQ] = useState("");

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-lg font-semibold mb-4">
        🔍 Live Search
      </h2>

      <input
        placeholder="Search..."
        className="w-full border rounded-lg px-3 py-2 mb-4
                   focus:ring-2 focus:ring-blue-500 outline-none"
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="space-y-1">
        {items
          .filter((i) =>
            i.toLowerCase().includes(q.toLowerCase())
          )
          .map((item) => (
            <p key={item} className="text-gray-700">
              {item.split(new RegExp(`(${q})`, "gi")).map((p, i) =>
                p.toLowerCase() === q.toLowerCase() ? (
                  <b key={i} className="text-blue-600">
                    {p}
                  </b>
                ) : (
                  p
                )
              )}
            </p>
          ))}
      </div>
    </div>
  );
};

export default SearchList;
