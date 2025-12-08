"use client";
import { useState, useEffect } from "react";

interface LessonPlansProps {
  className: string;
}

interface FileItem {
  name: string;
  type: string;
  data: string;
}

export default function LessonPlans({ className }: LessonPlansProps) {
  const storageKey = `lesson_plans_${className}`;
  const [files, setFiles] = useState<FileItem[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setFiles(JSON.parse(saved));
    }
  }, []);

  const uploadFile = () => {
    if (!selectedFile) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const newFile: FileItem = {
        name: selectedFile.name,
        type: selectedFile.type,
        data: e.target?.result as string,
      };

      const updated = [...files, newFile];
      setFiles(updated);
      localStorage.setItem(storageKey, JSON.stringify(updated));
      setSelectedFile(null);
    };

    reader.readAsDataURL(selectedFile);
  };

  const deleteFile = (name: string) => {
    const updated = files.filter((f) => f.name !== name);
    setFiles(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  return (
    <div className="border p-5 rounded-xl">
      <h2 className="text-2xl mb-4">
        Lesson Plans & Teaching Resources — Class {className}
      </h2>

      <div className="mb-6">
        <input
          type="file"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          className="mb-3"
        />

        <button
          className="px-4 py-2 bg-blue-700 text-white rounded"
          onClick={uploadFile}
        >
          Upload File
        </button>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-2">Uploaded Files</h3>

        {files.length === 0 && (
          <p className="text-gray-500">No lesson plans uploaded yet.</p>
        )}

        <ul className="space-y-3">
          {files.map((file, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-3 border rounded"
            >
              <div>
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-gray-500">{file.type}</p>
              </div>

              <div className="flex gap-3">
                <a
                  href={file.data}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  View
                </a>

                <button
                  className="text-red-600"
                  onClick={() => deleteFile(file.name)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
