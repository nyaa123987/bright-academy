"use client";
import { useState } from "react";
import Assignments from "./Assignments";

export default function AssignmentsManager() {
  const [selectedClass, setSelectedClass] = useState("2I");

  return (
    <div className="space-y-5">
      <h2 className="text-3xl font-bold">Assignments Management</h2>

      <div className="flex gap-3">
        {["2I", "4N", "4B"].map((cls) => (
          <button
            key={cls}
            onClick={() => setSelectedClass(cls)}
            className={`px-4 py-2 rounded ${
              selectedClass === cls
                ? "bg-blue-700 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Class {cls}
          </button>
        ))}
      </div>

      <Assignments className={selectedClass} />
    </div>
  );
}
