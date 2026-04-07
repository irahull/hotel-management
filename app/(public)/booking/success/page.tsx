import Link from "next/link";
import Button from "@/components/Button";

export default function BookingSuccessPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
        {/* Success Icon */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600 mb-4">
          Your reservation has been successfully created. A confirmation email has been sent to your inbox.
        </p>

        {/* Confirmation Details */}
        <div className="bg-gray-50 rounded-lg p-4 my-6 text-left">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Confirmation Number:</span> #BK2024001
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <span className="font-semibold">Check your email:</span> You'll receive a detailed confirmation with booking details.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link href="/bookings" className="block">
            <Button className="w-full">View My Bookings</Button>
          </Link>
          <Link href="/rooms" className="block">
            <Button variant="outline" className="w-full">
              Browse More Rooms
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
