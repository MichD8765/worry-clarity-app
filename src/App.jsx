import { useContext } from "react";
import { WorryContext } from "./context/WorryContext";
import WorryInput from "./components/WorryInput";
import WorryList from "./components/WorryList";
import ClarityPanel from "./components/ClarityPanel";
import TopThree from "./components/TopThree";

export default function App() {
  const { selectedWorryId } = useContext(WorryContext);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Nav */}
      <div className="bg-brand text-white p-4 text-xl font-bold shadow">
        Worry → Clarity
      </div>

      <div className="flex flex-1">
        {/* LEFT PANEL */}
        <div className="w-full md:w-1/3 border-r border-gray-300 p-4 bg-white">
          <WorryInput />
          <WorryList />
        </div>

        {/* RIGHT PANEL */}
        <div className="hidden md:block w-2/3 p-6">
          <TopThree />
          {selectedWorryId ? (
            <ClarityPanel />
          ) : (
            <div className="text-gray-400 text-lg mt-20 text-center">
              Select a worry from the left to view the clarity panel.
            </div>
          )}
        </div>
      </div>

      {/* On small screens show clarity below */}
      <div className="md:hidden p-4">
        <TopThree />
        {selectedWorryId && <ClarityPanel />}
      </div>
    </div>
  );
}
