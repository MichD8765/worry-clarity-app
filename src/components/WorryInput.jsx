import { useState, useContext } from "react";
import { WorryContext } from "../context/WorryContext";

export default function WorryInput() {
  const { addWorry } = useContext(WorryContext);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [intensity, setIntensity] = useState(5);

  const handleAdd = () => {
    if (!title.trim()) return;
    addWorry(title, category, intensity);
    setTitle("");
  };

  return (
    <div className="mb-6">
      <input
        className="w-full p-2 border rounded mb-2"
        placeholder="Enter worry..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="flex gap-2 mb-2">
        <select
          className="border p-2 rounded w-1/2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Work</option>
          <option>Relationship</option>
          <option>Money</option>
          <option>Personal</option>
        </select>

        <div className="flex flex-col w-1/2">
          <input
            type="range"
            min="1"
            max="10"
            value={intensity}
            className="w-full"
            onChange={(e) => setIntensity(Number(e.target.value))}
          />
          <span className="text-xs text-gray-500 text-right">
            Intensity: {intensity}
          </span>
        </div>
      </div>

      <button
        onClick={handleAdd}
        className="w-full bg-brand text-white p-2 rounded hover:bg-blue-800 transition"
      >
        Add Worry
      </button>
    </div>
  );
}
