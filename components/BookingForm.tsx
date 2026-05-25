import React, { useState } from "react";
import bookingsData from "../data/bookings.json";
import restaurantsData from "../data/restaurants.json";

let nextId = 1;

interface BookingRecord {
  phone: string;
  tableNumber: string;
  id: number;
  customerName: string;
  restaurantId: number;
  restaurantName: string;
  date: string;
  timeSlot: string;
  guests: number;
  tableType: string;
  status: string;
}

interface BookingFormProps {
  restaurantId: number;
  onBookingCreated: (booking: BookingRecord) => void;
}

const timeSlots = [
  "12 PM",
  "1 PM",
  "2 PM",
  "6 PM",
  "7 PM",
  "8 PM",
  "9 PM",
];

// Mapping of table types to available table numbers
const tableNumberMap: Record<string, string[]> = {
  Standard: ["S1", "S2", "S3"],
  Window: ["W1", "W2", "W3"],
  Family: ["F1", "F2", "F3"],
  Private: ["P1", "P2"],
};

const BookingForm: React.FC<BookingFormProps> = ({ restaurantId, onBookingCreated }) => {
  const [customerName, setCustomerName] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(timeSlots[0]);
  const [guests, setGuests] = useState(1);
  const [tableType, setTableType] = useState("Standard");
  const [phone, setPhone] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [error, setError] = useState("");

  const restaurant = restaurantsData.find((r) => r.id === restaurantId);
  const tableTypes = restaurant?.tableTypes
    ? Object.entries(restaurant.tableTypes).map(([type, count]) => ({ type, count }))
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    // Phone validation: Indian mobile number (10 digits, starts with 6-9)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      setError("Phone number must be a valid 10‑digit Indian mobile number starting with 6‑9.");
      return;
    }
    // Date validation: cannot be past date
    const today = new Date();
    today.setHours(0,0,0,0);
    const selectedDate = new Date(date);
    if (selectedDate < today) {
      setError("Please select today or a future date");
      return;
    }
    // Guest count validation remains
    if (guests < 1 || guests > 10) {
      setError("Guest count must be between 1 and 10.");
      return;
    }
    const conflict = bookingsData.some(
      (b) =>
        b.restaurantId === restaurantId &&
        b.date === date &&
        b.timeSlot === timeSlot &&
        b.tableType === tableType &&
        b.status === "Confirmed"
    );
    if (conflict) {
      setError("Selected slot and table type already booked.");
      return;
    }
    const newBooking: BookingRecord = {
      id: nextId++,
      customerName,
      restaurantId,
      restaurantName: restaurant?.name || "",
      date,
      timeSlot,
      guests,
      tableType,
      tableNumber,
      phone,
      status: "Confirmed",
    };
    onBookingCreated(newBooking);
    // Reset form
    setCustomerName("");
    setDate("");
    setTimeSlot(timeSlots[0]);
    setGuests(1);
    setTableType("Standard");
    setPhone("");
    setTableNumber("");
    return;
  }
    e.preventDefault();
    setError("");
    if (guests < 1 || guests > 10) {
      setError("Guest count must be between 1 and 10.");
      return;
    }
    const conflict = bookingsData.some(
      (b) =>
        b.restaurantId === restaurantId &&
        b.date === date &&
        b.timeSlot === timeSlot &&
        b.tableType === tableType &&
        b.status === "Confirmed"
    );
    if (conflict) {
      setError("Selected slot and table type already booked.");
      return;
    }
    const newBooking: BookingRecord = {
      id: nextId++,
      customerName,
      restaurantId,
      restaurantName: restaurant?.name || "",
      date,
      timeSlot,
      guests,
      tableType,
      status: "Confirmed",
    };
    onBookingCreated(newBooking);
    // Reset form
    setCustomerName("");
    setDate("");
    setTimeSlot(timeSlots[0]);
    setGuests(1);
    setTableType("Standard");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded shadow-md">
      {error && <p className="text-red-600">{error}</p>}
      <div>
        <label className="block font-medium">Customer Name</label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
          className="mt-1 block w-full border rounded px-2 py-1"
        />
      </div>
      <div>
        <label className="block font-medium">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="mt-1 block w-full border rounded px-2 py-1"
        />
      </div>
      <div>
        <label className="block font-medium">Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          className="mt-1 block w-full border rounded px-2 py-1"
        >
          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block font-medium">Guests</label>
        <input
          type="number"
          min={1}
          max={10}
          value={guests}
          onChange={(e) => setGuests(parseInt(e.target.value))}
          required
          className="mt-1 block w-full border rounded px-2 py-1"
        />
      </div>
      <div>
        <label className="block font-medium">Table Type</label>
        <select
          value={tableType}
          onChange={(e) => setTableType(e.target.value)}
          className="mt-1 block w-full border rounded px-2 py-1"
        >
          {tableTypes.map((t) => (
            <option key={t.type} value={t.type}>
              {t.type} (Available: {t.count})
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block font-medium">Choose Table Number</label>
        <select
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          className="mt-1 block w-full border rounded px-2 py-1"
        >
          <option value="">Select a table</option>
          {tableNumberMap[tableType].map((num) => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Book Table
      </button>
      {/* Booking preview */}
      {customerName && date && timeSlot && guests && tableType && tableNumber && (
        <div className="mt-4 p-4 border rounded bg-gray-50">
          <h3 className="font-medium mb-2">Booking Preview</h3>
          <p><strong>Restaurant:</strong> {restaurant?.name || ""}</p>
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Time Slot:</strong> {timeSlot}</p>
          <p><strong>Table Type:</strong> {tableType}</p>
          <p><strong>Table Number:</strong> {tableNumber}</p>
          <p><strong>Guests:</strong> {guests}</p>
        </div>
      )}
    </form>
  );
};

export default BookingForm;
