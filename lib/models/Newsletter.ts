import mongoose, { Schema, Document } from "mongoose";

export interface INewsletter extends Document {
  email: string;
  subscribedAt: Date;
  unsubscribed: boolean;
  unsubscribedAt?: Date;
}

const NewsletterSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      unique: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"],
    },
    subscribedAt: {
      type: Date,
      default: Date.now,
    },
    unsubscribed: {
      type: Boolean,
      default: false,
    },
    unsubscribedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Prevent duplicate model compilation
let Newsletter: any;

if (mongoose.models.Newsletter) {
  Newsletter = mongoose.model("Newsletter");
} else {
  Newsletter = mongoose.model("Newsletter", NewsletterSchema);
}

export default Newsletter;
