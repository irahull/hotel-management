import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import connectDB from "@/lib/db";
import Button from "@/components/Button";
import { Room } from "@/lib/models";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "HotelHub - Book Your Perfect Room",
  description:
    "Find and book the best hotels with competitive prices and excellent service",
};

async function getFeaturedRooms() {
  try {
    await connectDB();
    const rooms = await Room.find().limit(6).lean();
    return rooms;
  } catch (error) {
    console.error("Error fetching rooms:", error);
    return [];
  }
}

const propertyTypes = [
  {
    name: "Apartment",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=600&h=500&fit=crop",
  },
  {
    name: "Villa",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=500&fit=crop",
  },
  {
    name: "House",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=500&fit=crop",
  },
  {
    name: "Resort",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=500&fit=crop",
  },
  {
    name: "Bungalow",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=500&fit=crop",
  },
];

const travelPosts = [
  {
    title: "Luxury Getaways in the Mountains",
    desc: "Experience breathtaking views and peaceful escapes in premium stays.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=600&fit=crop",
  },
  {
    title: "Urban Living Reinvented",
    desc: "Modern stays crafted for travelers who love city energy and comfort.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&h=600&fit=crop",
  },
  {
    title: "Beachfront Paradise",
    desc: "Wake up to ocean breezes and unforgettable coastal experiences.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop",
  },
];

const features = [
  {
    icon: "🛏️",
    title: "Luxury Bedding",
    desc: "Premium quality beds and linens for complete comfort and restful sleep.",
  },
  {
    icon: "🍽️",
    title: "Fine Dining",
    desc: "Delight in exceptional cuisine and carefully curated dining experiences.",
  },
  {
    icon: "🧘",
    title: "Wellness Center",
    desc: "Relax and recharge with spa, wellness, and fitness experiences.",
  },
  {
    icon: "⭐",
    title: "Prime Locations",
    desc: "Stay close to top attractions, landmarks, and essential city hotspots.",
  },
];

export default async function HomePage() {
  const featuredRooms = await getFeaturedRooms();

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=1000&fit=crop"
            alt="Luxury hotel"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20">
          <div className="max-w-3xl">
            <p className="uppercase tracking-[0.3em] text-sm text-blue-300 mb-4">
              Luxury Stays & Comfort
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Discover Your <br /> Perfect Stay
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10">
              Explore elegant rooms, premium hospitality, and unforgettable
              experiences tailored for your next journey.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/rooms">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold">
                  Explore Rooms
                </Button>
              </Link>

              <Link href="/about">
                <Button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-3">
                Featured Rooms
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
                Discover new places
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl">
                Explore our handpicked selection of premium accommodations.
              </p>
            </div>

            <Link href="/rooms">
              <Button className="rounded-xl px-6 py-3">View All Rooms</Button>
            </Link>
          </div>

          {featuredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredRooms.slice(0, 6).map((room: any) => (
                <Link href={`/rooms/${room._id}`} key={room._id}>
                  <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 h-full">
                    <div className="relative h-80 overflow-hidden">
                      <Image
                        src={
                          room.images?.[0] ||
                          "https://images.unsplash.com/photo-1631049307038-da0ec9d70304?w=800&h=600&fit=crop"
                        }
                        alt={room.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-5 right-5 bg-white/95 backdrop-blur-sm px-5 py-2 rounded-full shadow-md">
                        <p className="font-bold text-gray-900">₹{room.price}</p>
                        <p className="text-xs text-gray-500">per night</p>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                        {room.name}
                      </h3>
                      <p className="text-gray-600">
                        For {room.capacity} guest
                        {room.capacity > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">
                No rooms available at the moment
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Property Type */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-3">
              Property Categories
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Browse by property type
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {propertyTypes.map((type) => (
              <Link href="/rooms" key={type.name}>
                <div className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300">
                  <Image
                    src={type.image}
                    alt={type.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <p className="text-white font-semibold text-xl">
                      {type.name}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-28 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-blue-400 font-semibold mb-4 uppercase tracking-wider text-sm">
                What We Offer
              </p>
              <h2 className="text-4xl md:text-6xl font-bold mb-10 leading-tight">
                Discover a unique living experience
              </h2>

              <div className="space-y-8">
                {features.map((item) => (
                  <div key={item.title} className="flex gap-5 group">
                    <div className="text-4xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-xl mb-2 group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&h=900&fit=crop"
                alt="Hotel experience"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </div>
        </div>
      </section>

      {/* Travel Inspiration */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-3">
              Inspiration
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              Stay up to date
            </h2>
            <p className="text-lg text-gray-600">
              Discover travel inspiration and exclusive experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {travelPosts.map((item) => (
              <div
                key={item.title}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-28 bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 right-1/3 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10" />
          <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-10" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue-400 font-semibold mb-4 uppercase tracking-wider text-sm">
            Newsletter
          </p>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Stay tuned</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Subscribe for exclusive deals, travel inspiration, and early access
            to new properties.
          </p>

          <NewsletterForm />

          <p className="text-gray-400 text-sm">
            ✨ Get notified about exclusive offers and new properties
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Ready to start your journey?
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Browse our exclusive collection and find your perfect accommodation
            today.
          </p>
          <Link href="/rooms">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-xl text-lg"
            >
              Explore All Rooms
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}