import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";

interface GalleryItem {
  url: string;
  type: "image" | "banner";
  altText: string;
}

export async function GET() {
  try {
    await dbConnect();

    // For now, we'll return an empty array
    // In a real implementation, you'd have a Gallery model
    const gallery: GalleryItem[] = [];

    return NextResponse.json(gallery);
  } catch (error) {
    console.error("Error fetching gallery:", error);
    return NextResponse.json({ error: "Failed to fetch gallery" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();

    // In a real implementation, you'd save to database
    const newItem = {
      _id: Date.now().toString(),
      url: body.url,
      type: body.type,
      altText: body.altText,
      createdAt: new Date(),
    };

    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    console.error("Error creating gallery item:", error);
    return NextResponse.json({ error: "Failed to create gallery item" }, { status: 500 });
  }
}
