import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Newsletter } from "@/lib/models";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email } = await req.json();

    if (!email || !email.trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingSubscriber = await Newsletter.findOne({ email: email.toLowerCase() });

    if (existingSubscriber) {
      if (existingSubscriber.unsubscribed) {
        // Resubscribe
        existingSubscriber.unsubscribed = false;
        existingSubscriber.unsubscribedAt = null;
        existingSubscriber.subscribedAt = new Date();
        await existingSubscriber.save();
        return NextResponse.json(
          { message: "Successfully resubscribed!" },
          { status: 200 }
        );
      } else {
        return NextResponse.json(
          { error: "Email is already subscribed" },
          { status: 409 }
        );
      }
    }

    // Create new subscriber
    const newSubscriber = new Newsletter({
      email: email.toLowerCase(),
      subscribedAt: new Date(),
    });

    await newSubscriber.save();

    return NextResponse.json(
      { message: "Successfully subscribed to newsletter!" },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to subscribe" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const subscribers = await Newsletter.countDocuments({ unsubscribed: false });
    return NextResponse.json({ subscribers }, { status: 200 });
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return NextResponse.json(
      { error: "Failed to fetch subscriber count" },
      { status: 500 }
    );
  }
}
