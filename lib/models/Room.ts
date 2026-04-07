import mongoose, { Schema } from "mongoose";

export interface IRoom {
  _id?: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  images: string[];
  rating: number;
  available: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const RoomSchema = new Schema<IRoom>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    capacity: { type: Number, required: true },
    amenities: { type: [String], default: [] },
    images: { type: [String], default: [] },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Room =
  mongoose.models.Room || mongoose.model<IRoom>("Room", RoomSchema);