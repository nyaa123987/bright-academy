"use client";
import { useState, useEffect } from "react";

interface Message {
  id: number;
  recipient: "Parents" | "Students" | "Staff";
  content: string;
  timestamp: string;
}

export default function Messaging() {
  const storageKey = "teacher_messages";
  const [messages, setMessages] = useState<Message[]>([]);
  const [recipient, setRecipient] = useState<Message["recipient"]>("Parents");
  const [content, setContent] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  const saveMessages = (updated: Message[]) => {
    setMessages(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const sendMessage = () => {
    if (!content.trim()) return alert("Please enter a message.");

    const newMessage: Message = {
      id: Date.now(),
      recipient,
      content,
      timestamp: new Date().toLocaleString(),
    };

    saveMessages([...messages, newMessage]);
    setContent("");
  };

  const deleteMessage = (id: number) => {
    const updated = messages.filter((m) => m.id !== id);
    saveMessages(updated);
  };

  return (
    <div className="border p-5 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Messaging</h2>

      <div className="mb-6 space-y-3">
        <select
          value={recipient}
          onChange={(e) => setRecipient(e.target.value as Message["recipient"])}
          className="border p-2 rounded w-full"
        >
          <option value="Parents">Parents</option>
          <option value="Students">Students</option>
          <option value="Staff">Staff</option>
        </select>

        <textarea
          placeholder={`Write a message to ${recipient}`}
          className="border p-2 rounded w-full"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          className="px-4 py-2 bg-blue-700 text-white rounded"
          onClick={sendMessage}
        >
          Send Message
        </button>
      </div>

      <h3 className="text-xl font-semibold mb-2">Message History</h3>
      {messages.length === 0 && (
        <p className="text-gray-500">No messages sent yet.</p>
      )}

      <ul className="space-y-3">
        {messages
          .slice()
          .reverse()
          .map((m) => (
            <li
              key={m.id}
              className="border p-3 rounded flex justify-between items-start"
            >
              <div>
                <p className="font-medium">
                  To: {m.recipient} —{" "}
                  <span className="text-sm text-gray-500">{m.timestamp}</span>
                </p>
                <p>{m.content}</p>
              </div>
              <button
                className="text-red-600 ml-3"
                onClick={() => deleteMessage(m.id)}
              >
                Delete
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}
