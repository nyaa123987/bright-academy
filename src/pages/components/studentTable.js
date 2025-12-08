"use client";

import { useEffect, useState } from "react";

export default function StudentTable({ className, students }) {
  const storageKey = `attendance-${className}`;
  const [records, setRecords] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setRecords(JSON.parse(saved));
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(records));
  }, [records, storageKey]);

  const updateStatus = (studentId, status) => {
    setRecords(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  return (
    <div className="container">
      <h2>Student List – {className}</h2>

      <table className="w-full border-collapse mt-5 text-left text-lg">
        <thead>
          <tr className="border-b border-gray-400">
            <th className="py-3">#</th>
            <th>Name</th>
            <th>Attendance</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student, index) => (
            <tr key={student.id} className="border-b border-gray-300">
              <td className="py-3">{index + 1}</td>
              <td>{student.name}</td>

              <td>
                <div className="flex gap-4">

                  <label className="flex gap-1 items-center">
                    <input
                      type="radio"
                      name={`att-${student.id}`}
                      checked={records[student.id] === "present"}
                      onChange={() => updateStatus(student.id, "present")}
                    />
                    Present
                  </label>

                  <label className="flex gap-1 items-center">
                    <input
                      type="radio"
                      name={`att-${student.id}`}
                      checked={records[student.id] === "absent"}
                      onChange={() => updateStatus(student.id, "absent")}
                    />
                    Absent
                  </label>

                  <label className="flex gap-1 items-center">
                    <input
                      type="radio"
                      name={`att-${student.id}`}
                      checked={records[student.id] === "excused"}
                      onChange={() => updateStatus(student.id, "excused")}
                    />
                    Excused
                  </label>

                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
