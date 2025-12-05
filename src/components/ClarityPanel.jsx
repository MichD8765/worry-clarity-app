import { useContext, useState } from "react";
import { WorryContext } from "../context/WorryContext";

function formatFullDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleString();
}

export default function ClarityPanel() {
  const {
    worries,
    selectedWorryId,
    addStep,
    toggleStep,
    updateWorry,
    deleteWorry,
  } = useContext(WorryContext);

  const worry = worries.find((w) => w.id === selectedWorryId);

  const [stepText, setStepText] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(worry?.title ?? "");
  const [editCategory, setEditCategory] = useState(worry?.category ?? "Work");
  const [editIntensity, setEditIntensity] = useState(worry?.intensity ?? 5);

  if (!worry) return null;

  // when worry changes (select different one), sync edit fields
  if (worry.title !== editTitle && !isEditing) {
    setEditTitle(worry.title);
    setEditCategory(worry.category);
    setEditIntensity(worry.intensity);
  }

  const handleSaveEdit = () => {
    updateWorry(worry.id, {
      title: editTitle,
      category: editCategory,
      intensity: editIntensity,
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Delete this worry and its steps?")) {
      deleteWorry(worry.id);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow mt-4">
      {/* Header row */}
      <div className="flex justify-between items-start mb-2">
        {isEditing ? (
          <input
            className="border p-2 rounded w-2/3 font-bold text-lg"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
        ) : (
          <h2 className="text-2xl font-bold">{worry.title}</h2>
        )}

        <div className="flex gap-2">
          {isEditing ? (
            <button
              className="px-3 py-1 text-sm bg-green-600 text-white rounded"
              onClick={handleSaveEdit}
            >
              Save
            </button>
          ) : (
            <button
              className="px-3 py-1 text-sm border border-brand text-brand rounded"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
          )}
          <button
            className="px-3 py-1 text-sm border border-red-600 text-red-600 rounded"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="text-gray-500 mb-2">
        {isEditing ? (
          <div className="flex gap-2 items-center">
            <select
              className="border p-1 rounded"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
            >
              <option>Work</option>
              <option>Relationship</option>
              <option>Money</option>
              <option>Personal</option>
            </select>

            <div className="flex items-center gap-2">
              <input
                type="range"
                min="1"
                max="10"
                value={editIntensity}
                onChange={(e) => setEditIntensity(Number(e.target.value))}
              />
              <span className="text-xs">Intensity: {editIntensity}</span>
            </div>
          </div>
        ) : (
          <>
            Category: {worry.category} • Intensity: {worry.intensity}
          </>
        )}
      </div>

      {worry.createdAt && (
        <div className="text-xs text-gray-400 mb-4">
          Created: {formatFullDate(worry.createdAt)}
        </div>
      )}

      {/* Add Step */}
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Next smallest step..."
          value={stepText}
          onChange={(e) => setStepText(e.target.value)}
        />
        <button
          className="bg-accent text-white px-4 py-2 rounded"
          onClick={() => {
            addStep(worry.id, stepText);
            setStepText("");
          }}
        >
          Add
        </button>
      </div>

      {/* Steps */}
      <div>
        {worry.steps.length === 0 && (
          <div className="text-gray-400 text-sm mb-2">
            Add your first action step for this worry.
          </div>
        )}

        {worry.steps.map((s) => (
          <div key={s.id} className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={s.done}
              onChange={() => toggleStep(worry.id, s.id)}
            />
            <span className={s.done ? "line-through text-gray-400" : ""}>
              {s.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
