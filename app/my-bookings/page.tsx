"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import bookingsJson from '@/data/bookings.json';

type BookingRecord = typeof bookingsJson[number];

const loadLocalBookings = () => {
  if (typeof window === 'undefined') return bookingsJson;
  try {
    const stored = window.localStorage.getItem('seatify-bookings');
    return stored ? (JSON.parse(stored) as BookingRecord[]) : bookingsJson;
  } catch {
    return bookingsJson;
  }
};

export default function MyBookings() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await fetch('/api/bookings');
        if (!response.ok) {
          throw new Error('Bookings API failed');
        }
        const data = (await response.json()) as BookingRecord[];
        setBookings(data);
      } catch {
        setBookings(loadLocalBookings());
      }
    };

    loadBookings();
  }, []);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,173,65,0.12),transparent_24%),linear-gradient(180deg,#050507_0%,#080811_100%)] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid gap-10 xl:grid-cols-[1fr_0.9fr]">
          <section className="space-y-6 rounded-[36px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Your itinerary</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight">My Bookings</h1>
              <p className="mt-3 max-w-2xl text-slate-300">Every confirmed table reservation, organized in one place for the Seatify experience.</p>
            </div>

            <div className="grid gap-4">
              {bookings.length === 0 ? (
                <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-center text-slate-300">
                  <p className="text-lg font-semibold text-white">No bookings yet</p>
                  <p className="mt-2">Browse restaurants and reserve a table to see your journey here.</p>
                  <Link href="/restaurants" className="mt-6 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
                    Browse restaurants
                  </Link>
                </div>
              ) : (
                bookings
                  .slice()
                  .sort((a, b) => a.date.localeCompare(b.date) || a.timeSlot.localeCompare(b.timeSlot))
                  .map((booking) => (
                    <div key={`${booking.id}-${booking.restaurantId}`} className="rounded-[32px] border border-white/10 bg-slate-900/80 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                          <p className="text-sm uppercase tracking-[0.3em] text-orange-200/80">{booking.restaurantName}</p>
                          <h2 className="mt-3 text-2xl font-semibold text-white">{booking.date} - {booking.timeSlot}</h2>
                          <p className="mt-2 text-sm text-slate-400">{booking.guests} guest{booking.guests > 1 ? 's' : ''} - {booking.tableType} - {booking.customerName}</p>
                        </div>
                        <span className={`rounded-full px-4 py-2 text-sm font-semibold ${booking.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-200' : booking.status === 'Cancelled' ? 'bg-red-500/10 text-red-200' : 'bg-slate-500/10 text-slate-200'}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </section>

          <aside className="space-y-6 rounded-[36px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Booking summary</p>
              <div className="mt-6 grid gap-4">
                <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Total reservations</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{bookings.length}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Confirmed reservations</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{bookings.filter((item) => item.status === 'Confirmed').length}</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              <p className="font-semibold text-white">Quick actions</p>
              <p className="mt-3">Return to restaurants to reserve more tables or share this page with your dining companions.</p>
            </div>
            <Link href="/restaurants" className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
              Continue browsing
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
