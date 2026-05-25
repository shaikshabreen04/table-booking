"use client";

import type { FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import bookingsJson from '@/data/bookings.json';

const timeSlots = ['12 PM', '1 PM', '2 PM', '6 PM', '7 PM', '8 PM', '9 PM'];
const guestOptions = Array.from({ length: 10 }, (_, index) => index + 1);

type BookingRecord = typeof bookingsJson[number];

type Restaurant = {
  id: number | string;
  name: string;
  location: string;
  rating: number;
  address?: string;
  photoUrl?: string;
  image?: string;
  description?: string;
  tableTypes: Record<string, number>;
  placeId?: string;
};

export default function BookingClient({ restaurantId }: { restaurantId: string }) {
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(timeSlots[0]);
  const [tableType, setTableType] = useState('Standard');
  const [selectedTable, setSelectedTable] = useState(4);
  const [guests, setGuests] = useState(2);
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'otp' | 'confirmed'>('idle');

  // Fetch restaurant from API
  useEffect(() => {
    async function fetchRestaurant() {
      if (!restaurantId) {
        setLoading(false);
        return;
      }

      try {
        console.log('booking restaurantId', restaurantId);
        const response = await fetch('/api/restaurants');
        if (!response.ok) throw new Error('Failed to fetch restaurants');

        const restaurants = await response.json() as Restaurant[];
        console.log('available restaurant ids', restaurants.map((r) => r.id));
        const found = restaurants.find((item) => {
          const idMatch = String(item.id) === String(restaurantId);
          const placeIdExact = String(item.placeId) === String(restaurantId);
          const placeIdOsmPrefixed = String(item.placeId) === `osm-${String(restaurantId)}`;
          return idMatch || placeIdExact || placeIdOsmPrefixed;
        });

        if (found) {
          setRestaurant(found);
          // Set initial table type from first available type
          const firstTableType = Object.keys(found.tableTypes)[0];
          if (firstTableType) setTableType(firstTableType);
        }
      } catch (error) {
        console.error('Failed to fetch restaurant:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRestaurant();
  }, [restaurantId]);

  const saveBookingLocal = (booking: BookingRecord) => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('seatify-bookings');
    const previous: BookingRecord[] = stored ? (JSON.parse(stored) as BookingRecord[]) : [];
    const current = [...previous, booking];
    window.localStorage.setItem('seatify-bookings', JSON.stringify(current));
  };

  const handleReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!restaurant) return;

    if (!name || !phone || !date || !timeSlot || !tableType) {
      setMessage('Please complete every field to continue.');
      return;
    }

    setMessage('Enter mock OTP 1234 to confirm your reservation.');
    setStatus('otp');
  };

  const handleConfirmOtp = async () => {
    if (!restaurant) return;
    if (otp !== '1234') {
      setMessage('OTP must be 1234 for this mock flow.');
      return;
    }

    const newBooking: BookingRecord = {
      id: Date.now(),
      customerName: name,
      customerPhone: phone,
      restaurantId: typeof restaurant.id === 'string' ? parseInt(restaurant.id, 10) : (restaurant.id as number),
      restaurantName: restaurant.name,
      date,
      timeSlot,
      guests,
      tableType,
      status: 'Confirmed',
    } as BookingRecord;

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBooking),
      });

      if (!response.ok) {
        throw new Error('Booking API failed');
      }

      const savedBooking = await response.json();
      if (!savedBooking?.id) {
        saveBookingLocal(newBooking);
      }
    } catch {
      saveBookingLocal(newBooking);
    }

    setStatus('confirmed');
    setMessage('Booking confirmed! Redirecting to My Bookings...');

    window.setTimeout(() => {
      router.push('/my-bookings');
    }, 2200);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container mx-auto px-6 py-24">
          <div className="rounded-[32px] border border-white/10 bg-slate-900/60 p-10 text-center shadow-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Loading booking</p>
            <h1 className="mt-6 text-4xl font-semibold">Fetching restaurant details...</h1>
          </div>
        </div>
      </main>
    );
  }

  if (!restaurant) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container mx-auto px-6 py-24">
          <div className="rounded-[32px] border border-white/10 bg-slate-900/60 p-10 text-center shadow-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Reservation flow</p>
            <h1 className="mt-6 text-4xl font-semibold">Restaurant not found</h1>
            <p className="mt-4 text-slate-300">Please select a venue from the restaurant list to begin your booking.</p>
            <Link href="/restaurants" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
              Browse restaurants
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,173,65,0.14),transparent_25%),linear-gradient(180deg,#050507_0%,#08080c_100%)] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr] items-start">
          <section className="rounded-[36px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-orange-300/90">Book your luxury table</p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight">Reserve {restaurant.name} with OTP confirmation</h1>
                <p className="mt-3 max-w-2xl text-slate-300">Choose your date, time slot, table type, and number of guests. Enter mock OTP 1234 to complete the booking.</p>
              </div>
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                <Image
                  src={restaurant.photoUrl || restaurant.image || 'https://images.unsplash.com/photo-1559339352-11d035aa65de'}
                  alt={restaurant.name}
                  width={1200}
                  height={640}
                  className="h-72 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute left-6 bottom-6 rounded-full bg-black/50 px-4 py-2 text-sm uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
                  {restaurant.location}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-orange-200/90">Venue</p>
                    <p className="mt-2 text-lg font-semibold">{restaurant.name}</p>
                    <p className="text-sm text-slate-400">{restaurant.location}</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-orange-200/90">Rating</p>
                    <p className="mt-2 text-lg font-semibold">{restaurant.rating} ?</p>
                    <p className="text-sm text-slate-400">Premium service</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleReservation} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-200">
                    Name
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-200">
                    Phone number
                    <input
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                      placeholder="+91 98765 43210"
                    />
                  </label>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-200">
                    Date
                    <input
                      type="date"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                    />
                  </label>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                  <label className="space-y-2 text-sm text-slate-200">
                    Time slot
                    <select
                      value={timeSlot}
                      onChange={(event) => setTimeSlot(event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot} className="bg-slate-950 text-white">{slot}</option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-2 text-sm text-slate-200">
                    Table type
                    <select
                      value={tableType}
                      onChange={(event) => setTableType(event.target.value)}
                      className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                    >
                      {Object.keys(restaurant.tableTypes).map((type) => (
                        <option key={type} value={type} className="bg-slate-950 text-white">{type}</option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-2 text-sm text-slate-200">
                    Guests
                    <select
                      value={guests}
                      onChange={(event) => setGuests(Number(event.target.value))}
                      className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                    >
                      {guestOptions.map((count) => (
                        <option key={count} value={count} className="bg-slate-950 text-white">{count} guest{count > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
                    <p className="font-semibold text-white">Booking preview</p>
                    <p className="mt-2">{restaurant.name} - {tableType} - {timeSlot}</p>
                    <p className="text-slate-400">{guests} guest{guests > 1 ? 's' : ''}</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                    <p className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Table selection</p>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {Array.from({ length: 9 }, (_, index) => {
                        const selected = selectedTable === index + 1;
                        return (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setSelectedTable(index + 1)}
                            className={`aspect-square rounded-3xl border px-2 text-xs font-semibold transition ${selected ? 'border-amber-300/80 bg-amber-300/20 text-amber-100 shadow-[0_0_0_2px_rgba(255,184,63,0.2)]' : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/10'}`}
                          >
                            {selected ? `Selected T${index + 1}` : `T${index + 1}`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
                    Continue to OTP
                  </button>
                </div>
              </form>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-orange-100">
                <p className="font-semibold">Mock OTP</p>
                <p className="mt-2 text-slate-300">Use code <span className="font-semibold text-white">1234</span> to confirm your booking in this demo flow.</p>
              </div>

              {status === 'otp' && (
                <div className="rounded-[32px] border border-amber-300/20 bg-amber-400/5 p-6 text-slate-100 shadow-[0_20px_60px_rgba(255,166,38,0.18)]">
                  <p className="text-sm uppercase tracking-[0.28em] text-amber-200/80">Secure confirmation</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto]">
                    <label className="space-y-2 text-sm text-slate-200">
                      Enter OTP
                      <input
                        value={otp}
                        onChange={(event) => setOtp(event.target.value)}
                        className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                        placeholder="1234"
                      />
                    </label>
                    <button onClick={handleConfirmOtp} className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
                      Confirm
                    </button>
                  </div>
                  {message && <p className="mt-3 text-sm text-slate-300">{message}</p>}
                </div>
              )}

              {status === 'confirmed' && (
                <div className="rounded-[32px] border border-emerald-300/20 bg-emerald-400/5 p-6 text-slate-100 shadow-[0_20px_60px_rgba(16,185,129,0.18)]">
                  <p className="text-sm uppercase tracking-[0.28em] text-emerald-200/90">Confirmed</p>
                  <h2 className="mt-4 text-2xl font-semibold">Your table is secured</h2>
                  <p className="mt-2 text-slate-300">Your reservation at {restaurant.name} is now confirmed. Head to My Bookings for all reservations.</p>
                </div>
              )}

              {message && status !== 'otp' && (
                <div className="rounded-3xl border border-orange-300/20 bg-orange-400/5 p-4 text-sm text-slate-100">{message}</div>
              )}
            </div>
          </section>

          <aside className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold">Booking flow</h2>
              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <p>Customer browses website freely.</p>
                <p>Select restaurant, then choose slot, table type, and guest count.</p>
                <p>Click Confirm Booking to receive the OTP modal.</p>
                <p>Use mock OTP <span className="font-semibold text-white">1234</span>.</p>
                <p>Booking status updates instantly with confirmation.</p>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Need help?</p>
              <p className="mt-3">Your confirmed reservations will appear in My Bookings. Share the confirmation details with your party before arrival.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Restaurant availability</p>
              <p className="mt-3">Table counts are illustrative and based on the venue&apos;s premium sections.</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
