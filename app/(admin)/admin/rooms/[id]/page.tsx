"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Room {
  _id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  bedType: string;
  amenities: string[];
  images: string[];
  rating: number;
  reviews: number;
}

export default function RoomDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await fetch(`/api/rooms/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setRoom(data);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoom();
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this room?")) return;

    try {
      await fetch(`/api/rooms/${params.id}`, { method: "DELETE" });
      router.push("/admin/rooms");
      router.refresh();
    } catch (error) {
      console.error("Error deleting room:", error);
    }
  };

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading room details...</div>;
  }

  if (!room) {
    return <div className="text-center text-gray-400">Room not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{room.name}</h2>
        <div className="flex gap-3">
          <Link
            href={`/admin/rooms/${params.id}/edit`}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Edit Room
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Delete Room
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Room Image */}
        <div className="md:col-span-2">
          <div className="bg-gray-800 rounded-lg overflow-hidden h-96">
            {room.images && room.images.length > 0 ? (
              <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                No image
              </div>
            )}
          </div>
        </div>

        {/* Room Info */}
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Price per Night</p>
              <p className="text-3xl font-bold text-blue-400">₹{room.price}</p>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <p className="text-gray-400 text-sm mb-2">Capacity</p>
              <p className="text-white font-semibold">{room.capacity} guests</p>
            </div>

            <div className="border-t border-gray-700 pt-4">
              <p className="text-gray-400 text-sm mb-2">Bed Type</p>
              <p className="text-white font-semibold capitalize">{room.bedType}</p>
            </div>

            {room.rating && (
              <div className="border-t border-gray-700 pt-4">
                <p className="text-gray-400 text-sm mb-2">Rating</p>
                <p className="text-white font-semibold">
                  ⭐ {room.rating} ({room.reviews} reviews)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-gray-800 rounded-lg p-6 mt-6">
        <h3 className="text-xl font-bold text-white mb-3">Description</h3>
        <p className="text-gray-300 leading-relaxed">{room.description}</p>
      </div>

      {/* Amenities */}
      {room.amenities.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-6 mt-6">
          <h3 className="text-xl font-bold text-white mb-4">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {room.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center space-x-2">
                <span className="text-blue-400">✓</span>
                <span className="text-gray-300">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="mt-6">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Rooms
        </button>
      </div>
    </div>
  );
}
