"use client";

import { useCart } from "@/lib/contexts/CartContext";
import Button from "./Button";
import Link from "next/link";

export default function CartSummary() {
  const { items, getTotalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
        <p className="text-gray-600 text-center py-8">Your cart is empty</p>
        <Link href="/rooms">
          <Button className="w-full">Browse Rooms</Button>
        </Link>
      </div>
    );
  }

  const totalPrice = getTotalPrice();
  const taxes = Math.round(totalPrice * 0.1 * 100) / 100; // 10% tax
  const finalTotal = parseFloat((totalPrice + taxes).toFixed(2));

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>

      {/* Items */}
      <div className="space-y-3 mb-4 border-b border-gray-300 pb-4">
        {items.map((item) => (
          <div key={item.roomId} className="flex justify-between text-sm">
            <div>
              <p className="font-medium text-gray-900">{item.roomName}</p>
              <p className="text-gray-500 text-xs">
                {item.checkInDate} to {item.checkOutDate}
              </p>
            </div>
            <p className="font-medium text-gray-900">₹{item.totalPrice.toFixed(2)}</p>
          </div>
        ))}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <p className="text-gray-600">Subtotal</p>
          <p className="font-medium text-gray-900">₹{totalPrice.toFixed(2)}</p>
        </div>
        <div className="flex justify-between text-sm">
          <p className="text-gray-600">Taxes (10%)</p>
          <p className="font-medium text-gray-900">${taxes.toFixed(2)}</p>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between text-lg font-bold text-gray-900 pt-4 border-t border-gray-300 mb-6">
        <p>Total</p>
        <p className="text-blue-600">${finalTotal.toFixed(2)}</p>
      </div>

      {/* Checkout Button */}
      <Link href="/booking/checkout">
        <Button className="w-full" size="lg">
          Proceed to Checkout
        </Button>
      </Link>
    </div>
  );
}
