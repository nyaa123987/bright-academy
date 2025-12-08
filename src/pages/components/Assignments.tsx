"use client";
import { useState, useEffect } from "react";

interface Assignment {
  id: number;
  title: string;
  description: string;
  deadline: string;
  file?: string;
  filename?: string;
  mark?: number;
}

interface AssignmentProps {
  className: string;
}

export default function Assignments({ className }: AssignmentProps) {
  const storageKey = `assignments_${className}`;

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setAssignments(JSON.parse(saved));
    }
  }, [className]);

  const saveAssignments = (updated: Assignment[]) => {
    setAssignments(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const createAssignment = () => {
    if (!title || !deadline) return alert("Title and deadline are required");

    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const fileData = e.target?.result as string;

        const newAssignment: Assignment = {
          id: Date.now(),
          title,
          description,
          deadline,
          file: fileData,
          filename: selectedFile.name,
        };

        saveAssignments([...assignments, newAssignment]);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      const newAssignment: Assignment = {
        id: Date.now(),
        title,
        description,
        deadline,
      };
      saveAssignments([...assignments, newAssignment]);
    }

    setTitle("");
    setDescription("");
    setDeadline("");
    setSelectedFile(null);
  };

  const deleteAssignment = (id: number) => {
    const updated = assignments.filter((a) => a.id !== id);
    saveAssignments(updated);
  };

  const updateMark = (id: number, value: number) => {
    const updated = assignments.map((a) =>
      a.id === id ? { ...a, mark: value } : a
    );
    saveAssignments(updated);
  };

  return (
    <div className="border p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Assignments — Class {className}
      </h2>

      <div className="mb-8 space-y-3">
        <input
          type="text"
          placeholder="Assignment Title"
          className="border p-2 rounded w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description (optional)"
          className="border p-2 rounded w-full"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 rounded w-full"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
        />

        <button
          className="px-4 py-2 bg-blue-700 text-white rounded"
          onClick={createAssignment}
        >
          Create Assignment
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-3">All Assignments</h3>

      {assignments.length === 0 && (
        <p className="text-gray-500">No assignments created yet.</p>
      )}

      <ul className="space-y-4">
        {assignments.map((a) => (
          <li key={a.id} className="p-4 border rounded">
            <p className="text-lg font-medium">{a.title}</p>
            <p className="text-sm text-gray-600">{a.description}</p>

            <p className="mt-1">
              <strong>Deadline:</strong> {a.deadline}
            </p>

            {a.file && (
              <a
                href={a.file}
                target="_blank"
                className="text-blue-600 underline block mt-1"
              >
                View Attachment ({a.filename})
              </a>
            )}

            <div className="mt-3">
              <label className="font-medium">Mark (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="border rounded px-2 py-1 ml-3 w-24"
                value={a.mark ?? ""}
                onChange={(e) => updateMark(a.id, Number(e.target.value))}
              />
            </div>

            <button
              className="mt-3 text-red-600"
              onClick={() => deleteAssignment(a.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
