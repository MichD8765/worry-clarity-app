import { createContext, useState, useEffect } from "react";
import { calculatePriority } from "../utils/priorityEngine";

export const WorryContext = createContext();

export function WorryProvider({ children }) {
  const [worries, setWorries] = useState(() => {
    const stored = localStorage.getItem("worries");
    return stored ? JSON.parse(stored) : [];
  });

  const [selectedWorryId, setSelectedWorryId] = useState(null);

  useEffect(() => {
    localStorage.setItem("worries", JSON.stringify(worries));
  }, [worries]);

  const addWorry = (title, category, intensity) => {
    const now = new Date();
    const newWorry = {
      id: Date.now(),
      title,
      category,
      intensity,
      steps: [],
      notes: "",
      createdAt: now.toISOString(),        // ← NEW
      priority: calculatePriority(intensity, 0),
    };
    const updated = [newWorry, ...worries];
    setWorries(updated);
    setSelectedWorryId(newWorry.id);
  };

  const selectWorry = (id) => {
    setSelectedWorryId(id);
  };

  const addStep = (worryId, text) => {
    if (!text.trim()) return;
    setWorries((prev) =>
      prev.map((w) =>
        w.id === worryId
          ? {
              ...w,
              steps: [...w.steps, { id: Date.now(), text, done: false }],
            }
          : w
      )
    );
  };

  const toggleStep = (worryId, stepId) => {
    setWorries((prev) =>
      prev.map((w) =>
        w.id === worryId
          ? {
              ...w,
              steps: w.steps.map((s) =>
                s.id === stepId ? { ...s, done: !s.done } : s
              ),
            }
          : w
      )
    );
  };

  // 🔹 NEW: update worry (for edit)
  const updateWorry = (id, updates) => {
    setWorries((prev) =>
      prev.map((w) => (w.id === id ? { ...w, ...updates } : w))
    );
  };

  // 🔹 NEW: delete worry
  const deleteWorry = (id) => {
    setWorries((prev) => prev.filter((w) => w.id !== id));
    if (selectedWorryId === id) {
      setSelectedWorryId(null);
    }
  };

  return (
    <WorryContext.Provider
      value={{
        worries,
        selectedWorryId,
        addWorry,
        selectWorry,
        addStep,
        toggleStep,
        updateWorry,    // ← expose new actions
        deleteWorry,
      }}
    >
      {children}
    </WorryContext.Provider>
  );
}
