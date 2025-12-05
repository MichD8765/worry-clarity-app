import { useContext } from "react";
import { WorryContext } from "../context/WorryContext";
import { getIntensityColor } from "../utils/intensityColors";

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString();
}

export default function WorryList() {
  const { worries, selectWorry, selectedWorryId } = useContext(WorryContext);

  return (
    <div>
      <h2 className="font-semibold mb-2">Your Worries</h2>

      {worries.length === 0 && (
        <div className="text-gray-400 text-sm">
          Add your first worry to get started.
        </div>
      )}

      <div className="space-y-2 mt-2">
        {worries.map((w) => (
          <button
            key={w.id}
            onClick={() => selectWorry(w.id)}
            className={`w-full text-left border p-3 rounded cursor-pointer hover:bg-gray-100 transition ${
              selectedWorryId === w.id ? "border-brand bg-blue-50" : ""
            }`}
          >
            <div className="flex justify-between items-center mb-1">
              <div className="font-semibold">{w.title}</div>
              {w.createdAt && (
                <span className="text-xs text-gray-400">
                  {formatDate(w.createdAt)}
                </span>
              )}
            </div>
            <div className="text-sm text-gray-500 flex justify-between">
              <span>{w.category}</span>
              <span className={getIntensityColor(w.intensity)}>
                Intensity {w.intensity}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
