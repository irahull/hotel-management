"use client";

import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
import { useState, useEffect } from "react";

interface CloudinaryUploadProps {
  maxImages?: number;
  onImagesChange: (images: string[]) => void;
  initialImages?: string[];
}

export default function CloudinaryUpload({
  maxImages = 5,
  onImagesChange,
  initialImages = [],
}: CloudinaryUploadProps) {
  const [images, setImages] = useState<string[]>(initialImages);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    setImages(initialImages);
  }, [initialImages]);

  const handleUpload = (result: any) => {
    if (result.event === 'success') {
      const newImage = result.info.secure_url;
      const availableSlots = maxImages - images.length;
      
      if (availableSlots > 0) {
        const updatedImages = [...images, newImage].slice(0, maxImages);
        setImages(updatedImages);
        onImagesChange(updatedImages);
      }
    }
    setIsUploading(false);
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    onImagesChange(updatedImages);
  };

  const canAddMore = images.length < maxImages;

  return (
    <div className="space-y-5">
      {/* Label with Counter */}
      <div className="flex items-center justify-between">
        <label className="block text-sm font-semibold text-white">
          Room Images
        </label>
        <span className={`text-sm font-medium ${
          images.length === maxImages ? "text-yellow-400" : "text-gray-400"
        }`}>
          {images.length} / {maxImages}
        </span>
      </div>

      {/* Upload Zone */}
      {canAddMore && (
        <CldUploadWidget
          uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || ""}
          onSuccess={handleUpload}
          onUpload={() => setIsUploading(true)}
          options={{
            maxFiles: maxImages,
            resourceType: "image",
            clientAllowedFormats: ["png", "jpg", "jpeg", "gif"],
            maxFileSize: 10485760, // 10MB
            multiple: true,
          }}
        >
          {({ open }) => (
            <button
              type="button"
              onClick={() => open()}
              disabled={isUploading}
              className="w-full border-2 border-dashed border-gray-600 hover:border-blue-500 rounded-lg p-8 transition-all duration-200 cursor-pointer group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex flex-col items-center justify-center gap-3">
                <div className={`text-4xl transition-transform duration-200 ${
                  isUploading ? "animate-pulse" : "group-hover:scale-110"
                }`}>
                  📸
                </div>
                <p className="text-gray-300 font-medium text-center">
                  {isUploading ? "Uploading..." : "Click to upload or drag and drop"}
                </p>
                <p className="text-gray-500 text-sm">
                  PNG, JPG, GIF up to 10MB
                </p>
              </div>
            </button>
          )}
        </CldUploadWidget>
      )}

      {/* Max Images Reached */}
      {!canAddMore && (
        <div className="w-full bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-600/30 rounded-lg p-4 text-center">
          <p className="text-green-400 text-sm font-medium">
            ✓ All {maxImages} images uploaded
          </p>
        </div>
      )}

      {/* Image Preview Grid */}
      {images.length > 0 && (
        <div className="space-y-4">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">
            Preview ({images.length})
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-lg overflow-hidden bg-gray-800 border border-gray-700 group hover:border-blue-500 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Image
                  src={image}
                  alt={`Room image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-200 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="p-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg hover:shadow-xl"
                    title="Remove image"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>

                {/* Index Badge */}
                <div className="absolute top-2 right-2 bg-gray-900/90 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md group-hover:bg-gray-900">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips Section */}
      {images.length === 0 && (
        <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4 mt-2">
          <p className="text-blue-300 text-sm text-center font-medium">
            💡 Tip: Upload high-quality images in landscape format for best display
          </p>
        </div>
      )}

      {/* Hidden Input for Form Submission */}
      <input
        type="hidden"
        name="images"
        value={JSON.stringify(images)}
      />
    </div>
  );
}
