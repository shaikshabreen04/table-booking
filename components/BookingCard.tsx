import React from 'react';

interface BookingCardProps {
  booking: {
    id: string;
    customerName: string;
    restaurantName: string;
    date: string; // ISO string
    timeSlot: string;
    guests: number;
    tableType: string;
    status: 'Confirmed' | 'Cancelled' | 'Completed';
  };
  onCancel: (id: string) => void;
}

const statusColors: Record<string, string> = {
  Confirmed: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
  Completed: 'bg-blue-100 text-blue-800',
};

export const BookingCard: React.FC<BookingCardProps> = ({ booking, onCancel }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">{booking.customerName}</h3>
        <span className={`px-2 py-1 rounded ${statusColors[booking.status]}`}> {booking.status} </span>
      </div>
      <p className="text-sm text-gray-600">
        {booking.restaurantName} – {booking.date} @ {booking.timeSlot}
      </p>
      <p className="text-sm">
        Guests: {booking.guests} • Table: {booking.tableType}
      </p>
      {booking.status === 'Confirmed' && (
        <button
          className="mt-2 self-start text-sm text-red-600 hover:underline"
          onClick={() => onCancel(booking.id)}
        >
          Cancel Booking
        </button>
      )}
    </div>
  );
};
