"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "./Button";

interface RoomCardProps {
  id: string;
  name: string;
  price: number;
  capacity: number;
  images: string[];
  rating: number;
  amenities: string[];
}

export default function RoomCard({
  id,
  name,
  price,
  capacity,
  images,
  rating,
  amenities,
}: RoomCardProps) {
  const imageUrl = images[0] || "https://via.placeholder.com/300x200?text=Room+Image";

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-48 w-full bg-gray-200">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 m-2 rounded-lg">
          ★ {rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Price */}
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-900 flex-1">{name}</h3>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600">₹{price}</p>
            <p className="text-sm text-gray-500">/night</p>
          </div>
        </div>

        {/* Capacity */}
        <p className="text-sm text-gray-600 mb-3 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4.354a4 4 0 110 5.292M15 12H9m4.354-11.354l2.828 2.828M19.354 15.354l2.828 2.828"
            />
          </svg>
          Capacity: {capacity} Guests
        </p>

        {/* Amenities */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-700 mb-2">Amenities:</p>
          <div className="flex flex-wrap gap-1">
            {amenities.slice(0, 3).map((amenity, index) => (
              <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {amenity}
              </span>
            ))}
            {amenities.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                +{amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <Link href={`/rooms/${id}`} className="block">
          <Button className="w-full">View Details</Button>
        </Link>
      </div>
    </div>
  );
}
