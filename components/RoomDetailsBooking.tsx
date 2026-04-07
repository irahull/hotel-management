"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/contexts/CartContext";
import BookingForm from "@/components/BookingForm";
import { toast } from "sonner";

export function RoomDetailsBookingClient({
  roomId,
  roomName,
  roomPrice,
}: {
  roomId: string;
  roomName: string;
  roomPrice: number;
}) {
  const [bookingLoading, setBookingLoading] = useState(false);
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = async (bookingData: {
    checkInDate: Date;
    checkOutDate: Date;
    guests: number;
  }) => {
    try {
      setBookingLoading(true);

      const nights = Math.ceil(
        (bookingData.checkOutDate.getTime() - bookingData.checkInDate.getTime()) /
          (1000 * 60 * 60 * 24)
      );
      const totalPrice = roomPrice * nights;

      addToCart({
        roomId,
        roomName,
        price: roomPrice,
        checkInDate: bookingData.checkInDate.toISOString().split("T")[0],
        checkOutDate: bookingData.checkOutDate.toISOString().split("T")[0],
        guests: bookingData.guests,
        totalPrice,
      });

      toast.success("🛎️ Room added to cart!", {
        description: "Proceed to checkout to complete your booking"
      });
      router.push("/booking");
    } catch (err: any) {
      toast.error("Booking Error", {
        description: err.message || "Failed to add room to cart"
      });
    } finally {
      setBookingLoading(false);
    }
  };

  return <BookingForm onSubmit={handleAddToCart} loading={bookingLoading} />;
}
