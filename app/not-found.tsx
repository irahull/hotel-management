import Link from "next/link";
import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
        </p>

        <div className="space-y-3">
          <Link href="/">
            <Button className="w-full">Back to Home</Button>
          </Link>
          <Link href="/rooms">
            <Button variant="outline" className="w-full">
              Browse Rooms
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
