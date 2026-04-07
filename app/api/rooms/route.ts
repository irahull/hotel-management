import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { isAdmin } from "@/lib/auth";
import { Room } from "@/lib/models";

// GET ALL ROOMS
export async function GET() {
  try {
    await dbConnect();
    const rooms = await Room.find().sort({ createdAt: -1 });

    return NextResponse.json(rooms);
  } catch (error) {
    console.error("Error fetching rooms:", error);
    return NextResponse.json(
      { error: "Failed to fetch rooms" },
      { status: 500 }
    );
  }
}

// CREATE ROOM
export async function POST(req: Request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    await dbConnect();
    const body = await req.json();

    const newRoom = await Room.create({
      name: body.name,
      description: body.description,
      price: body.price,
      capacity: body.capacity,
      bedType: body.bedType,
      amenities: body.amenities || [],
      images: body.images || [],
    });

    return NextResponse.json(newRoom, { status: 201 });
  } catch (error) {
    console.error("Error creating room:", error);
    return NextResponse.json(
      { error: "Failed to create room" },
      { status: 500 }
    );
  }
}