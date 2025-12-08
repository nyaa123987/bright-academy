"use client";
import { useState, useEffect } from "react";

interface ProfileData {
  name: string;
  email: string;
  password: string;
  profilePic?: string;
}

const STORAGE_KEY = "teacher_profile";

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData>({
    name: "",
    email: "",
    password: "",
  });

  const [newPassword, setNewPassword] = useState("");
  const [profileFile, setProfileFile] = useState<File | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const saveProfile = (updated: ProfileData) => {
    setProfile(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleProfilePicChange = () => {
    if (!profileFile) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const updated = { ...profile, profilePic: e.target?.result as string };
      saveProfile(updated);
      setProfileFile(null);
    };
    reader.readAsDataURL(profileFile);
  };

  const handleUpdatePassword = () => {
    if (!newPassword) return alert("Enter a new password.");
    const updated = { ...profile, password: newPassword };
    saveProfile(updated);
    setNewPassword("");
    alert("Password updated successfully!");
  };

  return (
    <div className="border p-6 rounded-xl max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold">My Profile</h2>

      <div className="flex items-center gap-5">
        <div className="w-24 h-24 rounded-full overflow-hidden border">
          {profile.profilePic ? (
            <img
              src={profile.profilePic}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">No Image</span>
            </div>
          )}
        </div>
        <div className="flex gap-3 items-center">
          <input
            type="file"
            onChange={(e) => setProfileFile(e.target.files?.[0] || null)}
          />
          <button
            className="px-3 py-1 bg-blue-700 text-white rounded"
            onClick={handleProfilePicChange}
          >
            Update
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex gap-3 items-center">
          <label className="w-24 font-medium">Name:</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => saveProfile({ ...profile, name: e.target.value })}
            className="border p-2 rounded flex-1"
          />
        </div>

        <div className="flex gap-3 items-center">
          <label className="w-24 font-medium">Email:</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) =>
              saveProfile({ ...profile, email: e.target.value })
            }
            className="border p-2 rounded flex-1"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="font-medium">Update Password:</label>
        <div className="flex gap-3">
          <input
            type="password"
            placeholder="New Password"
            className="border p-2 rounded flex-1"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-blue-700 text-white rounded"
            onClick={handleUpdatePassword}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
