"use client";

import { useEffect, useState } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export default function AdminSettingsPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/users");
        const data = await response.json();
        setUsers(data);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: "user" | "admin") => {
    try {
      const response = await fetch(`/api/users/${userId}/role`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });

      if (response.ok) {
        setUsers((prev) =>
          prev.map((user) => (user._id === userId ? { ...user, role: newRole } : user))
        );
      }
    } catch (error) {
      console.error("Error updating role:", error);
    }
  };

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading users...</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Admin Settings</h2>

      {/* Role Management */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white mb-4">User Role Management</h3>
        <p className="text-gray-400 text-sm mb-6">
          Manage user roles. Only admins can access the admin panel and perform operations.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-white font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-white font-semibold">Email</th>
                <th className="px-6 py-3 text-left text-white font-semibold">Current Role</th>
                <th className="px-6 py-3 text-left text-white font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-750 transition-colors">
                  <td className="px-6 py-4 text-white font-medium">{user.name}</td>
                  <td className="px-6 py-4 text-gray-300">{user.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        user.role === "admin"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-600 text-gray-200"
                      }`}
                    >
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    {user.role === "user" ? (
                      <button
                        onClick={() => handleRoleChange(user._id, "admin")}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                      >
                        Make Admin
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRoleChange(user._id, "user")}
                        className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                      >
                        Remove Admin
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-900 border border-blue-700 rounded-lg p-4">
        <p className="text-blue-100 text-sm">
          💡 <strong>Tip:</strong> Admin users can access the admin panel and perform all operations.
          Regular users can only book rooms and manage their own bookings.
        </p>
      </div>
    </div>
  );
}
