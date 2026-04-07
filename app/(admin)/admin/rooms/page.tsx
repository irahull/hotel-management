"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Room {
  _id: string;
  name: string;
  price: number;
  capacity: number;
  images: string[];
  status: "available" | "booked" | "maintenance";
}

export default function RoomsListPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await fetch("/api/rooms");
        const data = await response.json();
        setRooms(data);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRooms();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this room?")) return;

    try {
      await fetch(`/api/rooms/${id}`, { method: "DELETE" });
      setRooms(rooms.filter((room) => room._id !== id));
    } catch (error) {
      console.error("Error deleting room:", error);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      available: "bg-green-100 text-green-800",
      booked: "bg-red-100 text-red-800",
      maintenance: "bg-yellow-100 text-yellow-800",
    };
    return styles[status as keyof typeof styles] || styles.available;
  };

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading rooms...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">All Rooms</h2>
        <Link
          href="/admin/rooms/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          + Add New Room
        </Link>
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-white font-semibold">Image</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Room Name</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Price</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Capacity</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {rooms.map((room) => (
              <tr key={room._id} className="hover:bg-gray-750 transition-colors">
                <td className="px-6 py-4">
                  {room.images && room.images.length > 0 ? (
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-700">
                      <Image
                        src={room.images[0]}
                        alt={room.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-gray-700 flex items-center justify-center text-gray-500">
                      No image
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-white font-medium">{room.name}</td>
                <td className="px-6 py-4 text-gray-300">₹{room.price}</td>
                <td className="px-6 py-4 text-gray-300">{room.capacity} guests</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(room.status)}`}>
                    {room.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <Link
                    href={`/admin/rooms/${room._id}`}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    View
                  </Link>
                  <Link
                    href={`/admin/rooms/${room._id}/edit`}
                    className="text-green-400 hover:text-green-300 text-sm font-medium"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(room._id)}
                    className="text-red-400 hover:text-red-300 text-sm font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rooms.length === 0 && (
        <div className="text-center py-12 bg-gray-800 rounded-lg">
          <p className="text-gray-400 mb-4">No rooms found</p>
          <Link
            href="/admin/rooms/add"
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Add your first room
          </Link>
        </div>
      )}
    </div>
  );
}
