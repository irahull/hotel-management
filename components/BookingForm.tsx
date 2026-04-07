"use client";

import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface BookingFormProps {
  onSubmit: (data: {
    checkInDate: Date;
    checkOutDate: Date;
    guests: number;
  }) => void;
  loading?: boolean;
}

export default function BookingForm({ onSubmit, loading = false }: BookingFormProps) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [checkInDate, setCheckInDate] = useState<Date>(tomorrow);
  const [checkOutDate, setCheckOutDate] = useState<Date>(new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000));
  const [guests, setGuests] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!checkInDate) newErrors.checkInDate = "Check-in date is required";
    if (!checkOutDate) newErrors.checkOutDate = "Check-out date is required";
    if (checkOutDate <= checkInDate) {
      newErrors.checkOutDate = "Check-out date must be after check-in date";
    }
    if (guests < 1) newErrors.guests = "At least 1 guest required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({ checkInDate, checkOutDate, guests });
  };

  const calculateNights = () => {
    const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-gray-50 p-6 rounded-lg">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Details</h3>

      {/* Check-in Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Check-in Date
        </label>
        <div className="relative">
          <DatePicker
            selected={checkInDate}
            onChange={(date: Date | null) => {
              if (date) {
                setCheckInDate(date);
                setErrors({ ...errors, checkInDate: "" });
              }
            }}
            minDate={new Date()}
            dateFormat="MMM dd, yyyy"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.checkInDate ? "border-red-500" : "border-gray-300"
            }`}
          />
        </div>
        {errors.checkInDate && <p className="text-red-500 text-sm mt-1">{errors.checkInDate}</p>}
      </div>

      {/* Check-out Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Check-out Date
        </label>
        <DatePicker
          selected={checkOutDate}
          onChange={(date: Date | null) => {
            if (date) {
              setCheckOutDate(date);
              setErrors({ ...errors, checkOutDate: "" });
            }
          }}
          minDate={new Date(checkInDate.getTime() + 24 * 60 * 60 * 1000)}
          dateFormat="MMM dd, yyyy"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.checkOutDate ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.checkOutDate && <p className="text-red-500 text-sm mt-1">{errors.checkOutDate}</p>}
      </div>

      {/* Guests */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Number of Guests
        </label>
        <select
          value={guests}
          onChange={(e) => {
            setGuests(parseInt(e.target.value));
            setErrors({ ...errors, guests: "" });
          }}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.guests ? "border-red-500" : "border-gray-300"
          }`}
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </select>
        {errors.guests && <p className="text-red-500 text-sm mt-1">{errors.guests}</p>}
      </div>

      {/* Nights Summary */}
      <div className="bg-white p-3 rounded-lg border border-gray-200">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">{calculateNights()} night(s)</span> | {checkInDate.toLocaleDateString()} - {checkOutDate.toLocaleDateString()}
        </p>
      </div>

      {/* Submit Button */}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Processing..." : "Book Now"}
      </Button>
    </form>
  );
}
