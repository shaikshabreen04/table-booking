'use client';

import { useMemo, type MouseEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const IMAGE_URLS = {
  interior: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
  dining: 'https://images.unsplash.com/photo-1552566626-52f8b828add9',
  platter: 'https://images.unsplash.com/photo-1544025162-d76694265947',
  hero: 'https://images.unsplash.com/photo-1559339352-11d035aa65de',
  food: 'https://images.unsplash.com/photo-1551218808-94e220e084d2',
  fine: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
};

const featureCards = [
  'Real-time Availability',
  'Instant Booking',
  'Secure Payments',
  'Easy Management',
  'Save Favorites',
  'Quick Confirmation',
];

const howSteps = [
  { title: 'Search Restaurant', icon: '🔍' },
  { title: 'Pick Date & Time', icon: '🗓️' },
  { title: 'Select Table', icon: '🪑' },
  { title: 'Confirm Booking', icon: '✅' },
  { title: 'Enjoy Meal', icon: '🍽️' },
];

export default function Home() {
  const xMouse = useMotionValue(0);
  const yMouse = useMotionValue(0);
  const rotateX = useTransform(yMouse, [-40, 40], [10, -10]);
  const rotateY = useTransform(xMouse, [-40, 40], [-10, 10]);

  const phoneMotionStyle = useMemo(
    () => ({ rotateX, rotateY }),
    [rotateX, rotateY],
  );

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    xMouse.set(x / 18);
    yMouse.set(y / 18);
  };

  const handleMouseLeave = () => {
    xMouse.set(0);
    yMouse.set(0);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050507] text-white">
      <section
        className="relative min-h-screen overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.35), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=90')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(249,115,22,0.35),transparent_45%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-24 h-[24rem] rounded-full bg-orange-500/12 blur-3xl" />
        <div className="pointer-events-none absolute left-10 top-40 h-28 w-28 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="pointer-events-none absolute right-14 top-72 h-24 w-24 rounded-full bg-orange-500/15 blur-3xl" />
        <div className="absolute inset-0">
          {[...Array(18)].map((_, index) => {
            const size = 2 + (index % 4) * 2;
            const x = (index * 7) % 100;
            const y = (index * 13) % 100;
            return (
              <span
                key={index}
                className="absolute inline-block rounded-full bg-amber-300/20 blur-sm"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  transform: `translate(-50%, -50%)`,
                }}
              />
            );
          })}
        </div>

        <div className="container mx-auto px-6 py-10 lg:py-16 relative">
          <nav className="relative z-10 flex items-center justify-between text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <div className="rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 px-4 py-2 text-slate-950 font-semibold shadow-[0_24px_80px_rgba(255,169,60,0.25)]">
                Seatify
              </div>
              <div className="hidden gap-8 md:flex">
                {['Home', 'Restaurants', 'My Bookings', 'About Us', 'Contact'].map((link) => (
                  <Link key={link} href={link === 'Home' ? '/' : `/${link.toLowerCase().replace(/\s+/g, '-')}`} className="transition hover:text-amber-300">
                    {link}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/restaurants" className="rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_20px_50px_rgba(255,157,45,0.25)] transition hover:brightness-110">
              Book a Table
            </Link>
          </nav>

          <div className="grid gap-10 py-12 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
            <div className="relative z-10 space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-amber-300/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.34em] text-amber-200">
                SMART DINING STARTS HERE
              </div>
              <div className="space-y-6">
                <h1 className="text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
                  Table Booking,
                  <span className="block text-amber-200">Made Smart</span>
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-200/90">
                  Discover top restaurants, check availability in real-time, and book your favorite table in just a few taps.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-2">
                {featureCards.map((feature) => (
                  <div key={feature} className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10">
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/restaurants" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl transition hover:brightness-110">
                  Explore Restaurants
                </Link>
                <Link href="#how-it-works" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-slate-100 transition hover:bg-white/10">
                  How It Works
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute inset-x-0 top-14 h-[18rem] rounded-[50%] bg-orange-500/12 blur-3xl" />
              <div className="absolute inset-x-0 bottom-16 mx-auto h-10 w-[520px] rounded-full bg-orange-500/25 blur-3xl" />
              <div className="absolute inset-x-0 bottom-10 mx-auto h-4 w-[500px] rounded-full bg-black/70" />

              <motion.div
                className="relative mx-auto flex h-[520px] w-full max-w-[860px] items-end justify-center perspective-[1200px] transform-gpu"
                style={phoneMotionStyle}
                transition={{ type: 'spring', stiffness: 30, damping: 22 }}
              >
                <div className="absolute inset-x-0 bottom-16 mx-auto h-6 w-[520px] rounded-full bg-orange-500/20 blur-3xl" />
                <div className="absolute inset-x-0 bottom-14 mx-auto h-4 w-[500px] rounded-full bg-black/60" />

                <motion.div
                  className="absolute left-[10%] bottom-0 z-10 h-[420px] w-[220px] rounded-[2.5rem] border border-orange-300/30 bg-slate-950/90 shadow-[0_30px_90px_rgba(249,115,22,0.18)] opacity-90"
                  style={{ rotate: -10 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/90">
                    <div className="absolute inset-x-4 top-4 h-3 rounded-full bg-white/15" />
                    <div className="absolute inset-x-4 top-12 h-[220px] overflow-hidden rounded-[2.25rem] bg-slate-950/90">
                      <Image
                        src={IMAGE_URLS.dining}
                        alt="Restaurant list"
                        width={212}
                        height={220}
                        className="h-full w-full object-cover brightness-110 contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>
                    <div className="absolute left-4 right-4 top-[260px] rounded-[28px] border border-white/10 bg-slate-950/90 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                      <p className="text-sm font-semibold text-white">Restaurant list</p>
                      <div className="mt-3 space-y-2 text-[11px] text-slate-400">
                        <p>Sunset Grill • 4.9</p>
                        <p>Riverside Bistro • 4.8</p>
                        <p>Gilded Table • 4.7</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute right-[10%] bottom-0 z-10 h-[420px] w-[220px] rounded-[2.5rem] border border-orange-300/30 bg-slate-950/90 shadow-[0_30px_90px_rgba(249,115,22,0.18)] opacity-90"
                  style={{ rotate: 10 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/90">
                    <div className="absolute inset-x-4 top-4 h-3 rounded-full bg-white/15" />
                    <div className="absolute inset-x-4 top-12 h-[220px] overflow-hidden rounded-[2.25rem] bg-slate-950/90">
                      <Image
                        src={IMAGE_URLS.platter}
                        alt="Booking confirm"
                        width={212}
                        height={220}
                        className="h-full w-full object-cover brightness-110 contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    </div>
                    <div className="absolute left-4 right-4 top-[260px] rounded-[28px] border border-white/10 bg-slate-950/90 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                      <p className="text-sm font-semibold text-white">Booking confirmed</p>
                      <div className="mt-3 space-y-2 text-[11px] text-slate-400">
                        <p>July 12 • 8:30 PM</p>
                        <p>Table 3 • Window seat</p>
                        <p className="text-amber-300">View details</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  className="relative z-20 h-[520px] w-[260px] rounded-[3rem] border border-orange-300/30 bg-[#050507]/95 shadow-[0_40px_120px_rgba(249,115,22,0.28)]"
                  whileHover={{ scale: 1.015 }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/90">
                    <div className="flex items-center justify-between px-5 pt-4 text-[11px] uppercase tracking-[0.28em] text-slate-400">
                      <span>9:41</span>
                      <span className="flex items-center gap-2">5G <span>▴▴</span></span>
                    </div>
                    <div className="mt-4 px-5">
                      <div className="rounded-[28px] bg-slate-900/90 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                        <div className="flex items-center justify-between text-sm text-slate-400">
                          <span className="font-semibold text-white">Seatify</span>
                          <span className="text-amber-300">Live</span>
                        </div>
                        <div className="mt-4 rounded-[28px] overflow-hidden border border-white/10 bg-slate-950/95">
                          <Image
                            src={IMAGE_URLS.hero}
                            alt="Restaurant hero"
                            width={232}
                            height={180}
                            className="h-[180px] w-full object-cover brightness-110"
                          />
                        </div>
                        <div className="mt-4 rounded-[24px] border border-white/10 bg-slate-950/90 p-3">
                          <div className="flex items-center gap-3 rounded-3xl bg-white/5 px-3 py-2 text-sm text-slate-300">
                            <span>🔍</span>
                            <span>Search restaurants</span>
                          </div>
                        </div>
                        <div className="mt-4 grid gap-3 text-sm text-slate-300">
                          <div className="rounded-[24px] bg-slate-950/95 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Next arrival</p>
                            <p className="mt-2 font-semibold text-white">Riverside Bistro</p>
                            <p className="mt-1 text-[11px] text-slate-400">Today • 7:00 PM • 2 guests</p>
                          </div>
                          <div className="rounded-[24px] bg-slate-950/95 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Table selection</p>
                            <div className="mt-3 grid grid-cols-3 gap-2">
                              {['1', '2', '3', '4', '5', '6'].map((table) => (
                                <div key={table} className="rounded-3xl border border-white/10 bg-white/5 py-2 text-center text-[12px] text-slate-300">
                                  T{table}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 rounded-[28px] bg-gradient-to-r from-orange-500 to-amber-300 p-3 text-center text-sm font-semibold text-slate-950 shadow-[0_20px_50px_rgba(255,159,50,0.28)]">
                          Confirm table
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16 xl:px-0">
        <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr] xl:items-start">
          <div className="rounded-[40px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="grid gap-5 lg:grid-cols-[0.7fr_0.3fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-4 py-2 text-sm text-amber-200">About the app</div>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight">A cinematic table booking experience for modern diners.</h2>
                <p className="mt-4 max-w-xl text-slate-300">Seatify blends rich restaurant imagery, instant availability, and secure confirmation into a modern reservation experience designed for dining enthusiasts who value convenience and quality.</p>
              </div>
              <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
                <Image
                  src={IMAGE_URLS.fine}
                  alt="Luxury restaurant interior"
                  width={480}
                  height={320}
                  className="h-64 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Restaurants', value: '500+' },
                { label: 'Bookings', value: '10K+' },
                { label: 'Rating', value: '4.8★' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl bg-white/5 p-5 text-center">
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="how-it-works" className="space-y-6 rounded-[40px] border border-white/10 bg-slate-950/80 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300/90">How it works</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Five animated steps to secure your table</h2>
              </div>
              <div className="rounded-full bg-white/5 px-4 py-3 text-sm text-slate-300">Smooth flow</div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            >
              {howSteps.map((step, index) => (
                <div key={step.title} className="relative">
                  <div className="group rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_rgba(255,140,0,0.12)] transition hover:-translate-y-1 hover:border-amber-300/30 hover:bg-white/10">
                    <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500/20 to-amber-300/20 text-2xl shadow-[0_20px_60px_rgba(255,150,50,0.18)]">
                      {step.icon}
                    </div>
                    <p className="mt-4 text-sm uppercase tracking-[0.24em] text-amber-200">Step {index + 1}</p>
                    <p className="mt-3 text-lg font-semibold text-white">{step.title}</p>
                  </div>
                  {index < howSteps.length - 1 ? (
                    <div className="hidden lg:flex absolute right-[-20px] top-1/2 h-[1px] w-20 -translate-y-1/2 items-center gap-2">
                      <span className="h-px w-full bg-gradient-to-r from-amber-300 via-amber-300/40 to-transparent" />
                      <span className="text-amber-300">→</span>
                    </div>
                  ) : null}
                </div>
              ))}
            </motion.div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[IMAGE_URLS.platter, IMAGE_URLS.food, IMAGE_URLS.dining].map((src, index) => (
                <div key={index} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
                  <Image src={src} alt={`Step preview ${index + 1}`} width={400} height={280} className="h-36 w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950/80 py-8">
        <div className="container mx-auto px-6 flex flex-col gap-4 text-sm text-slate-300 sm:flex-row sm:justify-between sm:text-base">
          <span className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">100% Secure Payments</span>
          <span className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">No Hidden Charges</span>
          <span className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">Instant Confirmation</span>
          <span className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">24/7 Support</span>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-sm text-slate-400">
        <div className="container mx-auto px-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>© Seatify - Smart Table Reservations</div>
        </div>
      </footer>
    </main>
  );
}
