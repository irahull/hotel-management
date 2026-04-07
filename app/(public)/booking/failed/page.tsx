import Link from "next/link";
import Button from "@/components/Button";

export default function BookingFailedPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8 text-center">
        {/* Error Icon */}
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Failed</h1>
        <p className="text-gray-600 mb-4">
          Unfortunately, we weren't able to process your booking. Please try again or contact our support team for assistance.
        </p>

        {/* Error Details */}
        <div className="bg-red-50 rounded-lg p-4 my-6 border-l-4 border-red-500">
          <p className="text-sm text-red-700 text-left">
            <span className="font-semibold">Error:</span> Payment processing failed. Please check your card details and try again.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link href="/booking/checkout" className="block">
            <Button className="w-full">Retry Booking</Button>
          </Link>
          <Link href="/rooms" className="block">
            <Button variant="outline" className="w-full">
              Browse Rooms
            </Button>
          </Link>
          <a href="mailto:support@hotelhub.com" className="block">
            <Button variant="secondary" className="w-full">
              Contact Support
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
