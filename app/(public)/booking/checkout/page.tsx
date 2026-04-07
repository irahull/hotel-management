"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCart } from "@/lib/contexts/CartContext";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Link from "next/link";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { items, getTotalPrice, clearCart } = useCart();

  const [formData, setFormData] = useState({
    guestName: session?.user?.name || "",
    guestEmail: session?.user?.email || "",
    guestPhone: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (items.length === 0 && !submitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <p className="text-blue-900 text-lg mb-4">Your cart is empty</p>
          <Link href="/rooms">
            <Button>Browse Rooms</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.guestName) newErrors.guestName = "Name is required";
    if (!formData.guestEmail) newErrors.guestEmail = "Email is required";
    if (!formData.guestPhone) newErrors.guestPhone = "Phone is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.zipCode) newErrors.zipCode = "Zip code is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Create bookings for each item in cart
      for (const item of items) {
        const response = await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomId: item.roomId,
            checkInDate: item.checkInDate,
            checkOutDate: item.checkOutDate,
            guests: item.guests,
            guestName: formData.guestName,
            guestEmail: formData.guestEmail,
            guestPhone: formData.guestPhone,
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Failed to create booking");
        }
      }

      // Success!
      clearCart();
      setSubmitted(true);
      router.push("/booking/success");
    } catch (error: any) {
      toast.error("Booking Error", {
        description: error.message || "Failed to create booking"
      });
    } finally {
      setLoading(false);
    }
  };

  const subtotal = getTotalPrice();
  const taxes = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + taxes;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Guest Information */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Guest Information</h2>
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  name="guestName"
                  value={formData.guestName}
                  onChange={handleChange}
                  error={errors.guestName}
                />
                <Input
                  label="Email"
                  name="guestEmail"
                  type="email"
                  value={formData.guestEmail}
                  onChange={handleChange}
                  error={errors.guestEmail}
                />
                <Input
                  label="Phone Number"
                  name="guestPhone"
                  value={formData.guestPhone}
                  onChange={handleChange}
                  error={errors.guestPhone}
                />
              </div>
            </div>

            {/* Address Information */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Address</h2>
              <div className="space-y-4">
                <Input
                  label="Street Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    error={errors.city}
                  />
                  <Input
                    label="Zip Code"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    error={errors.zipCode}
                  />
                </div>
              </div>
            </div>

            {/* Payment Information (Mock) */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h2>
              <p className="text-gray-600 mb-4">
                💳 This is a demo checkout. No actual payment will be processed.
              </p>
              <div className="space-y-4">
                <Input
                  label="Card Number"
                  name="cardNumber"
                  placeholder="4111 1111 1111 1111"
                  value={formData.cardNumber}
                  onChange={handleChange}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    name="expiryDate"
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChange={handleChange}
                  />
                  <Input label="CVV" name="cvv" placeholder="123" value={formData.cvv} onChange={handleChange} />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? "Processing..." : "Complete Booking"}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gray-50 rounded-lg p-6 sticky top-20">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto border-b border-gray-300 pb-6">
              {items.map((item) => (
                <div key={item.roomId} className="text-sm">
                  <p className="font-medium text-gray-900">{item.roomName}</p>
                  <p className="text-gray-600 text-xs">{item.checkInDate} - {item.checkOutDate}</p>
                  <div className="flex justify-between mt-1">
                    <span className="text-gray-600">₹{item.price}/night</span>
                    <span className="font-medium text-gray-900">₹{item.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <p>Subtotal</p>
                <p>₹{subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-gray-600">
                <p>Taxes (10%)</p>
                <p>₹{taxes.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-900 pt-6 border-t border-gray-300">
              <p>Total</p>
              <p className="text-blue-600">₹{total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
