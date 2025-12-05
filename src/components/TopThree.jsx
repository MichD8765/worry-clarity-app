import { useContext } from "react";
import { WorryContext } from "../context/WorryContext";

export default function TopThree() {
  const { worries } = useContext(WorryContext);

  const top = [...worries]
    .sort((a, b) => b.intensity - a.intensity)
    .slice(0, 3);

  return (
    <div className="bg-blue-50 border border-blue-200 p-4 rounded shadow mb-4">
      <h2 className="font-bold text-brand mb-2">Today's Top 3</h2>

      {top.length === 0 ? (
        <div className="text-gray-500 text-sm">
          Add worries to see your top priorities.
        </div>
      ) : (
        top.map((w, i) => (
          <div key={w.id} className="mb-1">
            {i + 1}. {w.title}
          </div>
        ))
      )}
    </div>
  );
}
