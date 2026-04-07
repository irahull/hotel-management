"use client";

import { useState } from "react";
import Image from "next/image";

interface RoomGalleryProps {
  images: string[];
  roomName: string;
}

export default function RoomGallery({ images, roomName }: RoomGalleryProps) {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const displayImages = images.length > 0 ? images : [
    "https://via.placeholder.com/800x600?text=Room+Image"
  ];

  if (showAllPhotos) {
    return (
      <div className="fixed inset-0 z-50 bg-white overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">{roomName} - All Photos</h2>
          <button
            onClick={() => setShowAllPhotos(false)}
            className="text-2xl text-gray-600 hover:text-gray-900"
          >
            ✕
          </button>
        </div>

        {/* All photos grid */}
        <div className="max-w-6xl mx-auto p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayImages.map((image, index) => (
              <div key={index} className="relative h-64 bg-gray-200 rounded-lg overflow-hidden">
                <Image
                  src={image}
                  alt={`${roomName} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Mobile layout - Main image + thumbnails */}
      <div className="sm:hidden space-y-4">
        {/* Main large image */}
        <div className="relative w-full h-[250px] rounded-xl overflow-hidden bg-gray-200">
          <Image
            src={displayImages[currentImageIndex]}
            alt={`${roomName} ${currentImageIndex + 1}`}
            fill
            className="object-cover"
          />
        </div>

        {/* Thumbnail gallery - 4 images in a row */}
        <div className="grid grid-cols-4 gap-2">
          {displayImages.slice(0, 4).map((image, index) => (
            <div
              key={index}
              className={`relative h-20 rounded-lg overflow-hidden bg-gray-200 cursor-pointer border-2 transition-all ${
                currentImageIndex === index 
                  ? 'border-blue-500 opacity-100' 
                  : 'border-transparent opacity-70 hover:opacity-100'
              }`}
              onClick={() => setCurrentImageIndex(index)}
            >
              <Image
                src={image}
                alt={`${roomName} ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
          
          {/* Show all photos button if more than 4 images */}
          {displayImages.length > 4 && (
            <div
              className="relative h-24 rounded-lg overflow-hidden bg-gray-100 cursor-pointer border-2 border-transparent hover:border-gray-300 transition-all"
              onClick={() => setShowAllPhotos(true)}
            >
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <div className="text-white text-center">
                  <svg className="w-6 h-6 mx-auto mb-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                  </svg>
                  <span className="text-xs font-medium">+{displayImages.length - 4}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Desktop layout - Original Airbnb style grid */}
      <div className="hidden sm:block">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-xl overflow-hidden bg-gray-200 h-[500px]">
          {/* Main image - larger */}
          <div className="col-span-2 row-span-2 relative">
            <Image
              src={displayImages[0]}
              alt={roomName}
              fill
              className="object-cover"
            />
          </div>

          {/* Secondary images */}
          {displayImages.length > 1 && (
            <div className="relative">
              <Image
                src={displayImages[1]}
                alt={`${roomName} 2`}
                fill
                className="object-cover"
              />
            </div>
          )}
          
          {displayImages.length > 2 && (
            <div className="relative">
              <Image
                src={displayImages[2]}
                alt={`${roomName} 3`}
                fill
                className="object-cover"
              />
            </div>
          )}

          {displayImages.length > 3 && (
            <div className="relative">
              <Image
                src={displayImages[3]}
                alt={`${roomName} 4`}
                fill
                className="object-cover"
              />
            </div>
          )}

          {displayImages.length > 4 && (
            <div className="relative group cursor-pointer" onClick={() => setShowAllPhotos(true)}>
              <Image
                src={displayImages[4]}
                alt={`${roomName} 5`}
                fill
                className="object-cover"
              />
              {/* Show all photos overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 flex items-center justify-center transition-all">
                <button className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-100">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                  </svg>
                  <span>Show all photos</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
