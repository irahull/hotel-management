"use client";

import Button from "@/components/Button";
import { useRouter } from "next/navigation";

export default function RoomDetailsError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-red-900 mb-2">Error Loading Room</h2>
        <p className="text-red-700 mb-6">
          Failed to load room details. The room might not exist or there was an error.
        </p>
        <div className="space-y-3">
          <Button onClick={reset} className="w-full">
            Try Again
          </Button>
          <Button onClick={() => router.push("/rooms")} variant="outline" className="w-full">
            Back to Rooms
          </Button>
        </div>
      </div>
    </div>
  );
}
