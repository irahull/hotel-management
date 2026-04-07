import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { User } from "@/lib/models";

export async function GET() {
  try {
    await dbConnect();
    const users = await User.aggregate([
      {
        $lookup: {
          from: "bookings",
          localField: "_id",
          foreignField: "userId",
          as: "bookings",
        },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          email: 1,
          role: 1,
          totalBookings: { $size: "$bookings" },
          createdAt: 1,
          status: { $cond: [{ $eq: ["$isActive", true] }, "active", "inactive"] },
        },
      },
      {
        $sort: { createdAt: -1 },
      },
    ]);

    return NextResponse.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
