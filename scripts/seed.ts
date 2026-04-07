import connectDB from "../lib/db";
import { Room, User } from "../lib/models";

const dummyRooms = [
  {
    name: "Deluxe Ocean View",
    description:
      "Experience luxury with stunning ocean views, king-size bed, and modern amenities. Perfect for romantic getaways.",
    price: 250,
    capacity: 2,
    amenities: ["WiFi", "AC", "Ocean View", "Balcony", "Mini Bar", "Flat Screen TV"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      "https://images.unsplash.com/photo-1611892437281-460bfbe1220a?w=500&h=400&fit=crop",
    ],
    rating: 4.8,
    available: true,
  },
  {
    name: "Premium Suite",
    description: "Spacious suite with separate living area, two bedrooms, and luxury bathroom with jacuzzi.",
    price: 350,
    capacity: 4,
    amenities: ["WiFi", "AC", "Jacuzzi", "Living Room", "Kitchen", "Concierge"],
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=400&fit=crop",
      "https://images.unsplash.com/photo-1566195992011-5527196588e3?w=500&h=400&fit=crop",
    ],
    rating: 4.9,
    available: true,
  },
  {
    name: "Standard Room",
    description: "Comfortable and affordable room with all essential amenities for a pleasant stay.",
    price: 120,
    capacity: 2,
    amenities: ["WiFi", "AC", "TV", "Work Desk", "Bathroom"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    ],
    rating: 4.5,
    available: true,
  },
  {
    name: "Family Room",
    description: "Ideal for families with spacious layout, multiple beds, and family-friendly amenities.",
    price: 280,
    capacity: 5,
    amenities: ["WiFi", "AC", "Multiple Beds", "Family Bathroom", "Kids Welcome", "Gaming Console"],
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop",
    ],
    rating: 4.7,
    available: true,
  },
  {
    name: "Romantic Suite",
    description: "Perfect for couples with canopy bed, rose petals, and champagne service on arrival.",
    price: 300,
    capacity: 2,
    amenities: [
      "WiFi",
      "AC",
      "Canopy Bed",
      "Champagne",
      "Rose Petals",
      "Couple Massage",
      "Romantic Dinner",
    ],
    images: [
      "https://images.unsplash.com/photo-1542314503-37143f4f1a2f?w=500&h=400&fit=crop",
    ],
    rating: 5.0,
    available: true,
  },
  {
    name: "Budget Room",
    description: "Economical option without compromising on cleanliness and basic comfort.",
    price: 80,
    capacity: 1,
    amenities: ["WiFi", "AC", "TV", "Private Bathroom"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
    ],
    rating: 4.2,
    available: true,
  },
  {
    name: "Garden View Room",
    description: "Serene room overlooking the hotel gardens with natural light and peaceful ambiance.",
    price: 180,
    capacity: 2,
    amenities: ["WiFi", "AC", "Garden View", "Balcony", "Botanical Bathroom Products"],
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400&fit=crop",
    ],
    rating: 4.6,
    available: true,
  },
  {
    name: "Penthouse Suite",
    description:
      "Ultimate luxury experience with private rooftop, state-of-the-art amenities, and personalized service.",
    price: 500,
    capacity: 4,
    amenities: [
      "WiFi",
      "AC",
      "Rooftop Access",
      "Private Chef",
      "Sauna",
      "Steam Room",
      "24/7 Butler",
      "Infinity Pool Access",
    ],
    images: [
      "https://images.unsplash.com/photo-1571508319789-73f3a69f44e4?w=500&h=400&fit=crop",
    ],
    rating: 5.0,
    available: true,
  },
];

const dummyUsers = [
  {
    email: "user@example.com",
    password: "password123",
    name: "John Doe",
    phone: "+1234567890",
  },
  {
    email: "alice@example.com",
    password: "password123",
    name: "Alice Johnson",
    phone: "+0987654321",
  },
];

async function seedDatabase() {
  try {
    await connectDB();
    console.log("✅ Connected to MongoDB");

    // Clear existing data (optional, comment out to keep existing data)
    await Room.deleteMany({});
    await User.deleteMany({});
    console.log("🧹 Cleared existing data");

    // Seed rooms
    const createdRooms = await Room.insertMany(dummyRooms);
    console.log(`✅ Seeded ${createdRooms.length} rooms`);

    // Seed users
    const createdUsers = await User.insertMany(dummyUsers);
    console.log(`✅ Seeded ${createdUsers.length} users`);

    console.log("\n🎉 Database seeding completed successfully!");
    console.log("\nTest credentials:");
    console.log("Email: user@example.com");
    console.log("Password: password123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
