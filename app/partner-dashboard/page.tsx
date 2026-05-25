'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import bookingsJson from '@/data/bookings.json';
import restaurantsData from '@/data/restaurants.json';

type BookingRecord = typeof bookingsJson[number];

function loadLocalBookings(): BookingRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = window.localStorage.getItem('seatify-bookings');
    return stored ? (JSON.parse(stored) as BookingRecord[]) : [];
  } catch {
    return [];
  }
}

export default function PartnerDashboardPage() {
  const router = useRouter();
  const [authorized] = useState(() => typeof window !== 'undefined' && window.sessionStorage.getItem('seatify-partner') === 'true');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled'>('All');

  useEffect(() => {
    if (!authorized) return;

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
  }, [authorized]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const lowerSearch = searchText.toLowerCase();
      const matchesSearch =
        booking.customerName.toLowerCase().includes(lowerSearch) ||
        (booking.customerPhone?.toLowerCase().includes(lowerSearch) ?? false) ||
        booking.restaurantName.toLowerCase().includes(lowerSearch) ||
        booking.date.includes(lowerSearch) ||
        booking.timeSlot.toLowerCase().includes(lowerSearch);

      const matchesStatus = filterStatus === 'All' || booking.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [bookings, filterStatus, searchText]);

  const todayDate = new Date().toISOString().slice(0, 10);
  const todayBookings = bookings.filter((booking) => booking.date === todayDate);
  const bookingCounts = {
    total: bookings.length,
    pending: bookings.filter((booking) => booking.status === 'Pending').length,
    confirmed: bookings.filter((booking) => booking.status === 'Confirmed').length,
    completed: bookings.filter((booking) => booking.status === 'Completed').length,
    cancelled: bookings.filter((booking) => booking.status === 'Cancelled').length,
  };

  const totalTables = restaurantsData.reduce(
    (sum, restaurant) => sum + Object.values(restaurant.tableTypes).reduce((count, value) => count + value, 0),
    0,
  );
  const occupiedTables = bookings.filter((booking) => booking.status === 'Confirmed').length;
  const availableTables = Math.max(totalTables - occupiedTables, 0);

  const handleUpdateStatus = async (id: number, status: BookingRecord['status']) => {
    setBookings((currentBookings) =>
      currentBookings.map((booking) => (booking.id === id ? { ...booking, status } : booking)),
    );

    try {
      await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
    } catch {
      // Keep the updated status locally if the API fails.
    }
  };

  const handleLogout = () => {
    if (typeof window === 'undefined') return;
    window.sessionStorage.removeItem('seatify-partner');
    router.push('/restaurant-partner');
  };

  if (!authorized) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="container mx-auto px-6 py-24">
          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-10 text-center shadow-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Partner portal</p>
            <h1 className="mt-6 text-4xl font-semibold">Access restricted</h1>
            <p className="mt-4 text-slate-300">Please sign in through the partner portal to view reservation management tools.</p>
            <Link href="/restaurant-partner" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110">
              Go to partner login
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#06080d] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="mb-8 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Restaurant Partner Dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold">Partner bookings control center</h1>
            <p className="mt-3 max-w-2xl text-slate-300">Review today’s reservations, search bookings, and update status for each table in the partner portal.</p>
          </div>
          <button onClick={handleLogout} className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
            Sign out
          </button>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.85fr]">
          <section className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Today’s bookings</p>
                <p className="mt-4 text-3xl font-semibold text-white">{todayBookings.length}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-200/80">Confirmed</p>
                <p className="mt-4 text-3xl font-semibold text-emerald-200">{bookingCounts.confirmed}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">Pending</p>
                <p className="mt-4 text-3xl font-semibold text-amber-200">{bookingCounts.pending}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-200/80">Available tables</p>
                <p className="mt-4 text-3xl font-semibold text-white">{availableTables}</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Search bookings</p>
                  <p className="mt-2 text-sm text-slate-400">Search by customer, phone, restaurant, date or slot.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 sm:w-[420px]">
                  <input
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    placeholder="Search bookings"
                    className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                  />
                  <select
                    value={filterStatus}
                    onChange={(event) => setFilterStatus(event.target.value as 'All' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled')}
                    className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                  >
                    <option value="All">All statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/80">
              <div className="border-b border-white/10 bg-slate-950/80 px-6 py-5">
                <h2 className="text-xl font-semibold">Booking feed</h2>
                <p className="mt-2 text-sm text-slate-400">Manage reservation statuses for upcoming restaurant bookings.</p>
              </div>
              <div className="divide-y divide-white/5 px-6 py-4 text-sm text-slate-200">
                {filteredBookings.length === 0 ? (
                  <div className="rounded-[24px] bg-slate-950/70 p-8 text-center text-slate-400">No reservations match the current search.</div>
                ) : (
                  filteredBookings.map((booking) => (
                    <div key={`${booking.id}-${booking.restaurantId}`} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-2">
                        <p className="text-sm uppercase tracking-[0.3em] text-orange-200/80">{booking.restaurantName}</p>
                        <p className="text-lg font-semibold text-white">{booking.customerName} · {booking.customerPhone ?? 'Phone N/A'}</p>
                        <p className="text-sm text-slate-400">{booking.date} · {booking.timeSlot} · {booking.tableType} · {booking.guests} guest{booking.guests > 1 ? 's' : ''}</p>
                      </div>
                      <div className="flex flex-col gap-3 sm:items-end">
                        <span className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold ${booking.status === 'Confirmed' ? 'bg-emerald-500/15 text-emerald-200' : booking.status === 'Cancelled' ? 'bg-red-500/15 text-red-200' : 'bg-slate-500/15 text-slate-200'}`}>
                          {booking.status}
                        </span>
                        <select
                          value={booking.status}
                          onChange={(event) => handleUpdateStatus(booking.id, event.target.value as BookingRecord['status'])}
                          className="rounded-3xl border border-white/10 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none transition focus:border-orange-400"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          <aside className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-orange-200/80">Partner summary</p>
              <div className="mt-6 grid gap-4">
                <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Total reservations</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{bookingCounts.total}</p>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Occupied tables</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{occupiedTables}</p>
                </div>
              </div>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-slate-300">
              <p className="text-sm font-semibold text-white">Restaurant portfolio</p>
              <p className="mt-4 text-sm text-slate-400">Tracking table availability across multiple partner venues helps ensure the right guest experience every day.</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
