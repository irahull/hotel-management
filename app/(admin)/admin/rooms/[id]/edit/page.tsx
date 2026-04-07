"use client";

import { useEffect, useState, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import CloudinaryUpload from "@/components/CloudinaryUpload";

interface Room {
  _id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  bedType: string;
  amenities: string[];
  images: string[];
}

export default function EditRoomPage() {
  const params = useParams();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Room | null>(null);

  const amenitiesOptions = [
    "WiFi",
    "AC",
    "TV",
    "Mini Bar",
    "Safe",
    "Bathroom",
    "Shower",
    "Balcony",
  ];

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await fetch(`/api/rooms/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setFormData(data);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoom();
  }, [params.id]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    if (!formData) return;
    const { name, value } = e.target;
    setFormData((prev) =>
      prev ? { ...prev, [name]: value } : null
    );
  };

  const handleAmenityToggle = (amenity: string) => {
    if (!formData) return;
    setFormData((prev) =>
      prev
        ? {
            ...prev,
            amenities: prev.amenities.includes(amenity)
              ? prev.amenities.filter((a) => a !== amenity)
              : [...prev.amenities, amenity],
          }
        : null
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/rooms/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push(`/admin/rooms/${params.id}`);
        router.refresh();
      }
    } catch (error) {
      console.error("Error updating room:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <div className="text-center text-gray-400">Loading room details...</div>;
  }

  if (!formData) {
    return <div className="text-center text-gray-400">Room not found</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Edit Room</h2>

      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 space-y-6">
        {/* Room Name */}
        <div>
          <label className="block text-white font-medium mb-2">Room Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-white font-medium mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            rows={4}
            required
          />
        </div>

        {/* Price & Capacity */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-white font-medium mb-2">Price per Night (₹)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-white font-medium mb-2">Capacity (guests)</label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Bed Type */}
        <div>
          <label className="block text-white font-medium mb-2">Bed Type</label>
          <select
            name="bedType"
            value={formData.bedType}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
          >
            <option value="single">Single Bed</option>
            <option value="double">Double Bed</option>
            <option value="twin">Twin Beds</option>
            <option value="queen">Queen Bed</option>
            <option value="king">King Bed</option>
          </select>
        </div>

        {/* Amenities */}
        <div>
          <label className="block text-white font-medium mb-3">Amenities</label>
          <div className="grid grid-cols-2 gap-3">
            {amenitiesOptions.map((amenity) => (
              <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.amenities.includes(amenity)}
                  onChange={() => handleAmenityToggle(amenity)}
                  className="w-4 h-4"
                />
                <span className="text-gray-300">{amenity}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Images Upload */}
        <CloudinaryUpload
          maxImages={5}
          initialImages={formData.images || []}
          onImagesChange={(images) =>
            setFormData((prev) => prev ? { ...prev, images } : null)
          }
        />

        {/* Actions */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-medium py-2 rounded-lg transition-colors"
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 rounded-lg transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
