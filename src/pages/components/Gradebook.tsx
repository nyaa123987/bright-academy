"use client";
import { useEffect, useState } from "react";

interface Student {
  id: number;
  name: string;
}

interface GradebookProps {
  className: string;
  students: Student[];
}

export default function Gradebook({ className, students }: GradebookProps) {
  const storageKey = `gradebook_${className}`;

  const [marks, setMarks] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setMarks(JSON.parse(saved));
    }
  }, []);

  const updateMark = (id: number, value: number) => {
    const newMarks = { ...marks, [id]: value };
    setMarks(newMarks);
    localStorage.setItem(storageKey, JSON.stringify(newMarks));
  };

  return (
    <div className="border p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Gradebook — Class {className}</h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">#</th>
            <th className="text-left p-2">Student Name</th>
            <th className="text-left p-2">Mark (%)</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={s.id} className="border-b">
              <td className="p-2">{index + 1}</td>
              <td className="p-2">{s.name}</td>
              <td className="p-2">
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="border rounded px-2 py-1 w-24"
                  value={marks[s.id] || ""}
                  onChange={(e) => updateMark(s.id, Number(e.target.value))}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
