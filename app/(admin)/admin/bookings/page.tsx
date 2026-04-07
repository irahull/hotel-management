"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

interface Booking {
  _id: string;
  roomId: string;
  roomName: string;
  guestName: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
}

export default function BookingsListPage() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/bookings");
        const data = await response.json();
        setBookings(data);
        
        // Check if user is admin based on session
        setIsAdmin((session?.user as any)?.role === "admin");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [session]);

  const filteredBookings =
    filterStatus === "all"
      ? bookings
      : bookings.filter((b) => b.status === filterStatus);

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      confirmed: "bg-green-100 text-green-800",
      cancelled: "bg-red-100 text-red-800",
      completed: "bg-blue-100 text-blue-800",
    };
    return colors[status as keyof typeof colors] || colors.pending;
  };

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading bookings...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">
          {isAdmin ? "All Bookings" : "My Bookings"}
        </h2>
        <div className="flex gap-2">
          {["all", "pending", "confirmed", "completed", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                filterStatus === status
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-white font-semibold">Guest Name</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Room</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Check-in</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Check-out</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Total Price</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Status</th>
              <th className="px-6 py-3 text-left text-white font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {filteredBookings.map((booking) => (
              <tr key={booking._id} className="hover:bg-gray-750 transition-colors">
                <td className="px-6 py-4 text-white font-medium">{booking.guestName}</td>
                <td className="px-6 py-4 text-gray-300">{booking.roomName}</td>
                <td className="px-6 py-4 text-gray-300">
                  {new Date(booking.checkInDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-300">
                  {new Date(booking.checkOutDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-gray-300 font-medium">₹{booking.totalPrice}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/admin/bookings/${booking._id}`}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredBookings.length === 0 && (
        <div className="text-center py-12 bg-gray-800 rounded-lg">
          <p className="text-gray-400">No bookings found</p>
        </div>
      )}
    </div>
  );
}
