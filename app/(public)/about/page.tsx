export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About HotelHub</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 mb-6">
            HotelHub is your premier online hotel booking platform, dedicated to providing travelers with the best rates and exceptional service. Founded in 2020, we've helped thousands of guests find their perfect accommodation.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-6">
            To make hotel booking simple, transparent, and affordable for everyone. We believe that finding great accommodation shouldn't be complicated.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Why Choose Us</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
            <li>Best price guarantee on all bookings</li>
            <li>Verified hotel reviews from real guests</li>
            <li>24/7 customer support</li>
            <li>Secure booking and payment process</li>
            <li>Free cancellation on most bookings</li>
            <li>Exclusive deals and discounts</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Team</h2>
          <p className="text-gray-700 mb-6">
            Our dedicated team of hospitality professionals works around the clock to ensure you have the best booking experience possible. We're passionate about travel and committed to saving you money.
          </p>
        </div>
      </div>
    </div>
  );
}
