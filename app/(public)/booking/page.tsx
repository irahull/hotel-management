"use client";

import { useCart } from "@/lib/contexts/CartContext";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Link from "next/link";
import Image from "next/image";

export default function BookingPage() {
  const { items, removeFromCart } = useCart();
  const router = useRouter();

  const subtotal = items.reduce((total, item) => total + item.totalPrice, 0);
  const taxes = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + taxes;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <svg
            className="w-16 h-16 text-gray-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m4-4h1m-4 0h1m-4 0h1"
            />
          </svg>
          <p className="text-gray-600 text-lg mb-6">Your cart is empty</p>
          <Link href="/rooms">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.roomId}
                className="bg-white border border-gray-200 rounded-lg p-6 flex justify-between items-start"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.roomName}</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {item.checkInDate} → {item.checkOutDate}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {item.guests} {item.guests === 1 ? "Guest" : "Guests"}
                  </p>
                  <p className="text-blue-600 font-semibold mt-2">₹{item.price}/night</p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">₹{item.totalPrice.toFixed(2)}</p>
                  <button
                    onClick={() => removeFromCart(item.roomId)}
                    className="text-red-600 hover:text-red-800 text-sm mt-4"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Link href="/rooms">
              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gray-50 rounded-lg p-6 sticky top-20">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 border-b border-gray-300 pb-6">
              <div className="flex justify-between text-gray-600">
                <p>Subtotal</p>
                <p>${subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-gray-600">
                <p>Taxes (10%)</p>
                <p>${taxes.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
              <p>Total</p>
              <p className="text-blue-600">${total.toFixed(2)}</p>
            </div>

            <Link href="/booking/checkout">
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
