"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  totalBookings: number;
  createdAt: string;
  status: "active" | "inactive";
}

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`/api/users/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setUser(data);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      await fetch(`/api/users/${params.id}`, { method: "DELETE" });
      router.push("/admin/users");
      router.refresh();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading user details...</div>;
  }

  if (!user) {
    return <div className="text-center text-gray-400">User not found</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{user.name}</h2>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Delete User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User Info */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Account Information</h3>
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Name</p>
              <p className="text-white font-medium">{user.name}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="text-white font-medium">{user.email}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Role</p>
              <p className="text-white font-medium capitalize">{user.role}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Account Created</p>
              <p className="text-white font-medium">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Info */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white mb-4">Booking Statistics</h3>
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Total Bookings</p>
              <p className="text-3xl font-bold text-blue-400">{user.totalBookings}</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm">Account Status</p>
              <p
                className={`text-white font-bold text-lg uppercase mt-2 px-3 py-1 rounded-full inline-block ${
                  user.status === "active"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {user.status}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="mt-6">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Users
        </button>
      </div>
    </div>
  );
}
