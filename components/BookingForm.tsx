"use client";

// BookingForm component handles customer booking creation with validation and conflict detection.
// It now includes optional tableNumber handling to stay compatible with existing booking data.


import React, { useMemo, useState } from "react";
import bookingsData from "../data/bookings.json";
import restaurantsData from "../data/restaurants.json";

let nextId = 1;

interface BookingRecord {
  id: number;
  customerName: string;
  phone: string;
  restaurantId: number;
  restaurantName: string;
  date: string;
  timeSlot: string;
  guests: number;
  tableType: string;
  tableNumber: string;
  status: string;
}

interface BookingFormProps {
  restaurantId: number;
  onBookingCreated: (booking: BookingRecord) => void;
}

const timeSlots = ["12 PM", "1 PM", "2 PM", "6 PM", "7 PM", "8 PM", "9 PM"];

const tableNumberMap: Record<string, string[]> = {
  Standard: ["S1", "S2", "S3"],
  Window: ["W1", "W2", "W3"],
  Family: ["F1", "F2", "F3"],
  Private: ["P1", "P2"],
};

const defaultTableTypes = {
  Standard: 10,
  Window: 4,
  Family: 3,
  Private: 2,
};

export default function BookingForm({
  restaurantId,
  onBookingCreated,
}: BookingFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(timeSlots[0]);
  const [guests, setGuests] = useState(2);
  const [tableType, setTableType] = useState("Standard");
  const [tableNumber, setTableNumber] = useState("S1");
  const [error, setError] = useState("");

  const restaurant = restaurantsData.find((r) => Number(r.id) === Number(restaurantId));

  const today = useMemo(() => {
    const now = new Date();
    return now.toISOString().split("T")[0];
  }, []);

  const tableTypes = Object.entries(
    restaurant?.tableTypes ?? defaultTableTypes
  ).map(([type, count]) => ({ type, count }));

  const availableTableNumbers = tableNumberMap[tableType] ?? [];

  const handleTableTypeChange = (value: string) => {
    setTableType(value);
    setTableNumber(tableNumberMap[value]?.[0] ?? "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      setError("Phone number must be a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    if (!date) {
      setError("Please select today or a future date");
      return;
    }

    if (date < today) {
      setError("Please select today or a future date");
      return;
    }

    if (guests < 1 || guests > 10) {
      setError("Guest count must be between 1 and 10.");
      return;
    }

    if (!tableNumber) {
      setError("Please choose a table number.");
      return;
    }

    const conflict = bookingsData.some(
      (b) =>
        Number(b.restaurantId) === Number(restaurantId) &&
        b.date === date &&
        b.timeSlot === timeSlot &&
        b.tableType === tableType &&
        // Only compare tableNumber if it exists on the booking record
        (b as any).tableNumber && (b as any).tableNumber === tableNumber &&
        b.status === "Confirmed"
    );

    if (conflict) {
      setError("Selected table is already booked for this date and time.");
      return;
    }

    const newBooking: BookingRecord = {
      id: nextId++,
      customerName: customerName.trim(),
      phone,
      restaurantId,
      restaurantName: restaurant?.name ?? "",
      date,
      timeSlot,
      guests,
      tableType,
      tableNumber,
      status: "Confirmed",
    };

    onBookingCreated(newBooking);

    setCustomerName("");
    setPhone("");
    setDate("");
    setTimeSlot(timeSlots[0]);
    setGuests(2);
    setTableType("Standard");
    setTableNumber("S1");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            required
            placeholder="Your name"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-orange-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">Phone number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            required
            placeholder="9876543210"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-orange-400"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-white">Date</label>
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-orange-400"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-white">Time slot</label>
          <select
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-orange-400"
          >
            {timeSlots.map((slot) => (
              <option key={slot} value={slot} className="bg-slate-950">
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">Table type</label>
          <select
            value={tableType}
            onChange={(e) => handleTableTypeChange(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-orange-400"
          >
            {tableTypes.map((t) => (
              <option key={t.type} value={t.type} className="bg-slate-950">
                {t.type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-orange-400"
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num} className="bg-slate-950">
                {num} {num === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">
          Choose Table Number
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {availableTableNumbers.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setTableNumber(num)}
              className={`rounded-2xl border px-4 py-4 text-sm font-semibold transition ${
                tableNumber === num
                  ? "border-orange-400 bg-orange-500/20 text-orange-200"
                  : "border-white/10 bg-white/5 text-white hover:border-orange-400/60"
              }`}
            >
              {tableNumber === num ? `Selected ${num}` : num}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
        <h3 className="mb-3 text-sm font-semibold text-white">Booking Preview</h3>
        <p className="text-sm text-slate-300">
          {restaurant?.name ?? "Selected Restaurant"} — {date || "Select date"} — {timeSlot}
        </p>
        <p className="text-sm text-slate-400">
          {tableType} table • Table {tableNumber || "not selected"} • {guests}{" "}
          {guests === 1 ? "guest" : "guests"}
        </p>
      </div>

      <button
        type="submit"
        className="w-full rounded-2xl bg-gradient-to-r from-orange-500 to-yellow-400 px-6 py-3 font-semibold text-black transition hover:scale-[1.02]"
      >
        Confirm Booking
      </button>
    </form>
  );
}