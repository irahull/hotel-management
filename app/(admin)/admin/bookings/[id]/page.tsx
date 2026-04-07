"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import Image from "next/image";

interface Booking {
  _id: string;
  roomId: string;
  roomName: string;
  roomImages?: string[];
  userId: string;
  guestName: string;
  email: string;
  phone: string;
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  notes: string;
}

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setError(null);
        const response = await fetch(`/api/bookings/${params.id}`);
        
        if (!response.ok) {
          const data = await response.json();
          setError(data.error || "Failed to fetch booking");
          setBooking(null);
          return;
        }

        const data = await response.json();
        setBooking(data);
      } catch (err) {
        setError("Error loading booking details");
        setBooking(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooking();
  }, [params.id]);

  const handleStatusChange = async (newStatus: string) => {
    if (!booking) return;

    try {
      const response = await fetch(`/api/bookings/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...booking, status: newStatus }),
      });

      if (response.ok) {
        const updatedBooking = await response.json();
        setBooking(updatedBooking);
        setError(null);
      } else {
        const data = await response.json();
        setError(data.error || "Failed to update booking");
      }
    } catch (err) {
      setError("Error updating booking status");
      console.error("Error updating booking:", err);
    }
  };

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
    return <div className="text-center text-gray-400">Loading booking details...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="inline-block bg-red-900 text-red-100 px-6 py-4 rounded-lg">
          <p className="font-semibold">Error</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-white transition-colors mt-6 block mx-auto"
        >
          ← Back to Bookings
        </button>
      </div>
    );
  }

  if (!booking) {
    return <div className="text-center text-gray-400">Booking not found</div>;
  }

  const checkInDate = new Date(booking.checkInDate);
  const checkOutDate = new Date(booking.checkOutDate);
  const nights = Math.ceil(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="max-w-4xl mx-auto">
      {error && (
        <div className="mb-6 p-4 bg-red-900 border border-red-700 text-red-100 rounded-lg">
          <p className="font-semibold">Error</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Booking Details</h2>
        <span className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(booking.status)}`}>
          {booking.status.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Guest & Booking Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Room Images Gallery */}
          {booking.roomImages && booking.roomImages.length > 0 && (
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4">Room Images</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {booking.roomImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative w-full h-40 bg-gray-700 rounded-lg overflow-hidden"
                  >
                    <Image
                      src={image}
                      alt={`${booking.roomName} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Guest Info */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Guest Information</h3>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">Name</p>
                <p className="text-white font-medium">{booking.guestName}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white font-medium">{booking.email}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Phone</p>
                <p className="text-white font-medium">{booking.phone}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Guests</p>
                <p className="text-white font-medium">
                  {booking.adults} Adults {booking.children > 0 && `+ ${booking.children} Children`}
                </p>
              </div>
            </div>
          </div>

          {/* Room & Dates */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Booking Details</h3>
            <div className="space-y-3">
              <div>
                <p className="text-gray-400 text-sm">Room</p>
                <p className="text-white font-medium">{booking.roomName}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Check-in</p>
                <p className="text-white font-medium">{checkInDate.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Check-out</p>
                <p className="text-white font-medium">{checkOutDate.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Duration</p>
                <p className="text-white font-medium">{nights} nights</p>
              </div>
            </div>
          </div>

          {/* Notes */}
          {booking.notes && (
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-3">Notes</h3>
              <p className="text-gray-300">{booking.notes}</p>
            </div>
          )}
        </div>

        {/* Right: Payment & Status */}
        <div className="space-y-6">
          {/* Payment Info */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Payment Information</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Total Price:</span>
                <span className="text-3xl font-bold text-blue-400">₹{booking.totalPrice}</span>
              </div>
            </div>
          </div>

          {/* Status Actions */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4">Change Status</h3>
            <div className="space-y-2">
              {["pending", "confirmed", "completed", "cancelled"].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={booking.status === status}
                  className={`w-full px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                    booking.status === status
                      ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                      : "bg-gray-700 text-white hover:bg-gray-600"
                  }`}
                >
                  Mark as {status}
                </button>
              ))}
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
          ← Back to Bookings
        </button>
      </div>
    </div>
  );
}
