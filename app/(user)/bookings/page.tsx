"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export const dynamic = "force-dynamic";

export default function BookingsPage() {
  const { data: session } = useSession();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/bookings");
        if (response.ok) {
          const data = await response.json();
          setBookings(data);
        }
      } catch (error) {
        console.error("Error fetching bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter((b) => b.status === filter);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Bookings</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8">
        {["all", "confirmed", "pending", "cancelled"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === status
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading bookings...</p>
        </div>
      ) : filteredBookings.length > 0 ? (
        <div className="space-y-6">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Room</p>
                  <p className="text-lg font-bold text-gray-900">
                    {booking.roomId?.name || "Room"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm mb-1">Check-in / Check-out</p>
                  <p className="text-gray-900">
                    {new Date(booking.checkInDate).toLocaleDateString()} -{" "}
                    {new Date(booking.checkOutDate).toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm mb-1">Total Price</p>
                  <p className="text-lg font-bold text-blue-600">₹{booking.totalPrice}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-200">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Guests</p>
                  <p className="text-gray-900">{booking.guests} {booking.guests === 1 ? "Guest" : "Guests"}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm mb-1">Booked On</p>
                  <p className="text-gray-900">
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-end">
                  <span
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      booking.status === "confirmed"
                        ? "bg-green-100 text-green-800"
                        : booking.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <p className="text-gray-600 text-lg">No bookings found</p>
        </div>
      )}
    </div>
  );
}
