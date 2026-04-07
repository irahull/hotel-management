import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import connectDB from "@/lib/db";
import { Booking, Room } from "@/lib/models";
import { authOptions } from "../auth/[...nextauth]/route";
import { bookingSchema } from "@/lib/validations";
import { isAdmin } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();

    // Validate input
    const validationResult = bookingSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error },
        { status: 400 }
      );
    }

    const { roomId, checkInDate, checkOutDate, guests, guestName, guestEmail, guestPhone } =
      validationResult.data;

    // Check if room exists
    const room = await Room.findById(roomId);
    if (!room) {
      return NextResponse.json({ error: "Room not found" }, { status: 404 });
    }

    // Calculate total price
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = room.price * nights;

    // Create booking
    const booking = await Booking.create({
      userId: session.user.id,
      roomId,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      guests,
      totalPrice,
      guestName,
      guestEmail,
      guestPhone,
      status: "pending",
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error: any) {
    console.error("Error creating booking:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    // Check if user is admin
    const userIsAdmin = await isAdmin();

    let query: any = {};
    if (!userIsAdmin) {
      // If not admin, only fetch user's own bookings
      query.userId = session.user.id;
    }

    // Get bookings (all if admin, user's only if not admin)
    const bookings = await Booking.find(query)
      .populate("roomId")
      .sort({ createdAt: -1 });

    return NextResponse.json(bookings);
  } catch (error: any) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
