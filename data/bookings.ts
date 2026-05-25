// In‑memory bookings store (no persistence)
export type Booking = {
  id: string;
  restaurantId: number;
  restaurantName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  guests: number;
  tableType: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
};

const bookings: Booking[] = [];

export function addBooking(b: Booking) {
  bookings.push(b);
}

export function getBookings() {
  return bookings;
}

export function getBookingById(id: string) {
  return bookings.find((b) => b.id === id);
}

export function getBookingsByPhone(phone: string) {
  return bookings.filter((b) => b.customerPhone === phone);
}

export function updateBookingStatus(id: string, status: Booking['status']) {
  const b = getBookingById(id);
  if (b) b.status = status;
}
