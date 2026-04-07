import { notFound } from "next/navigation";
import RoomGallery from "@/components/RoomGallery";
import { RoomDetailsBookingClient } from "@/components/RoomDetailsBooking";
import Link from "next/link";
import connectDB from "@/lib/db";
import { Room } from "@/lib/models";

interface RoomDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function getRoomData(id: string) {
  try {
    await connectDB();
    const room = await Room.findById(id);
    return room?.toObject() || null;
  } catch (error) {
    console.error("Error fetching room:", error);
    return null;
  }
}

export async function generateMetadata({ params }: RoomDetailsPageProps) {
  const { id } = await params;
  const room = await getRoomData(id);
  return {
    title: room?.name || "Room Details",
    description: room?.description || "View room details",
  };
}

export default async function RoomDetailsPage({ params }: RoomDetailsPageProps) {
  const { id } = await params;
  const room = await getRoomData(id);

  if (!room) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link
          href="/rooms"
          className="text-blue-600 hover:text-blue-800 flex items-center inline-block font-medium"
        >
          <span className="mr-2">←</span> Back to Rooms
        </Link>
      </div>

      {/* Gallery Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <RoomGallery images={room.images} roomName={room.name} />
      </div>

      {/* Room Info Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Room Details */}
          <div className="lg:col-span-2">
            {/* Title and Rating */}
            <div className="mb-8 border-b pb-8">
              <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-4">{room.name}</h2>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(Math.round(room.rating || 4))].map((_, i) => (
                      <span key={i} className="text-xl">★</span>
                    ))}
                  </div>
                  <span className="text-gray-700 ml-2 font-semibold">
                    {room.rating.toFixed(1)} · 
                  </span>
                </div>
                <div className="text-gray-700 font-medium">
                  Entire home
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12 pb-12 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About this place</h2>
              <p className="text-lg text-gray-700 leading-relaxed">{room.description}</p>
            </div>

            {/* Key Features */}
            <div className="mb-12 pb-12 border-b">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">👥</span>
                  <div>
                    <p className="font-semibold text-gray-900">Capacity</p>
                    <p className="text-gray-600">{room.capacity} guests</p>
                  </div>
                </div>
                {room.amenities && room.amenities.length > 0 && (
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">✨</span>
                    <div>
                      <p className="font-semibold text-gray-900">Amenities</p>
                      <p className="text-gray-600">{room.amenities.length} included</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Amenities List */}
            {room.amenities && room.amenities.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {room.amenities.map((amenity: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                      <span className="text-green-600 font-bold text-xl">✓</span>
                      <span className="text-gray-700 font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Section */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Guest Reviews</h2>
              <div className="space-y-8">
                {[
                  {
                    name: "John Doe",
                    rating: 5,
                    date: "2 weeks ago",
                    comment: "Amazing room with great views. Staff was very accommodating.",
                  },
                  {
                    name: "Jane Smith",
                    rating: 5,
                    date: "1 month ago",
                    comment: "Excellent quality and fantastic service. Would definitely return!",
                  },
                  {
                    name: "Mike Wilson",
                    rating: 4,
                    date: "2 months ago",
                    comment: "Great room and location. Minor issue with WiFi but resolved quickly.",
                  },
                ].map((review, index) => (
                  <div key={index} className="border-b pb-8">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900 text-lg">{review.name}</h4>
                        <p className="text-sm text-gray-500">{review.date}</p>
                      </div>
                      <div className="flex text-yellow-400">
                        {[...Array(review.rating)].map((_, i) => (
                          <span key={i} className="text-lg">★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 text-base leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card (Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              {/* Price Card */}
              <div className="border border-gray-300 rounded-lg p-6 shadow-md mb-6">
                <div className="mb-6">
                  <p className="text-gray-600 text-sm">Price per night</p>
                  <p className="text-4xl font-bold text-gray-900">₹{room.price}</p>
                </div>

                {/* Room Status */}
                <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-800 font-semibold flex items-center">
                    <span className="inline-block w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                    Available
                  </p>
                </div>

                {/* Booking Component */}
                <RoomDetailsBookingClient
                  roomId={room._id?.toString() || ""}
                  roomName={room.name}
                  roomPrice={room.price}
                />
              </div>

              {/* Info Box */}
              <div className="border border-gray-300 rounded-lg p-6">
                <p className="text-gray-700 text-sm">
                  <span className="font-semibold">📍 Location:</span> Perfect for exploring the city
                </p>
                <p className="text-gray-700 text-sm mt-4">
                  <span className="font-semibold">⏰ Check-in:</span> 3:00 PM
                </p>
                <p className="text-gray-700 text-sm mt-4">
                  <span className="font-semibold">🚪 Check-out:</span> 11:00 AM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}