'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PARTNER_EMAIL = 'partner@seatify.com';
const PARTNER_PASSWORD = 'partner123';

export default function RestaurantPartnerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (email === PARTNER_EMAIL && password === PARTNER_PASSWORD) {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem('seatify-partner', 'true');
      }
      router.push('/partner-dashboard');
      return;
    }

    setError('Invalid credentials. Use partner@seatify.com / partner123.');
  };

  return (
    <main className="min-h-screen bg-[#020306] text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-[36px] border border-white/10 bg-slate-950/90 px-8 py-10 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Restaurant Partner Portal</p>
              <h1 className="mt-4 text-4xl font-semibold">Seatify Partner Portal</h1>
              <p className="mt-4 text-slate-300">Manage reservations, table availability, and restaurant bookings in one secure partner dashboard.</p>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(255,165,0,0.08)]">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">Hidden partner access</p>
              <p className="mt-3 text-sm text-slate-300">This portal is intended for restaurant partners only. Access it directly via the hidden partner URL.</p>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <section className="rounded-[32px] border border-white/10 bg-slate-900/80 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
              <p className="text-sm uppercase tracking-[0.3em] text-orange-200/80">Login</p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300">Restaurant Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="partner@seatify.com"
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="partner123"
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-orange-400"
                    required
                  />
                </div>

                {error && <p className="text-sm text-red-400">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                >
                  Sign in to partner dashboard
                </button>
              </form>
            </section>

            <aside className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-slate-300 shadow-[0_20px_80px_rgba(255,165,0,0.08)]">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">Portal benefits</p>
              <ul className="mt-5 space-y-4 text-sm">
                <li>• Track today’s reservation flow.</li>
                <li>• Review confirmed, pending, completed and cancelled bookings.</li>
                <li>• Monitor table occupancy and available seating.</li>
                <li>• Search reservations by customer, restaurant, or date.</li>
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
