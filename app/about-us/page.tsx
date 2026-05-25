'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const benefits = [
  {
    title: 'Real Table Selection',
    description: 'Instead of simply booking a slot, users can visually choose their preferred table.',
    icon: '🪑',
  },
  {
    title: 'Real-Time Availability',
    description: 'See instantly which tables are available, occupied, or reserved.',
    icon: '⚡',
  },
  {
    title: 'OTP-Based Fast Booking',
    description: 'No complicated account creation. Secure OTP verification only when booking.',
    icon: '🔐',
  },
  {
    title: 'Luxury User Experience',
    description: 'A premium cinematic 3D interface inspired by modern high-end digital products.',
    icon: '✨',
  },
  {
    title: 'Instant Confirmation',
    description: 'Get booking confirmation immediately with complete reservation details.',
    icon: '✅',
  },
  {
    title: 'Smart Booking Management',
    description: 'Users can view, manage, or cancel bookings easily.',
    icon: '📱',
  },
];

const stats = [
  { label: 'Premium Restaurants', value: '500+' },
  { label: 'Happy Diners', value: '10,000+' },
  { label: 'Booking Success Rate', value: '98%' },
  { label: '24/7 Booking Access', value: 'Always On' },
];

const imageSrc = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80';

export default function AboutUs() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050507] text-white">
      <div className="relative overflow-hidden px-6 py-8 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,152,63,0.16),_transparent_45%)]" />
        <div className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="pointer-events-none absolute left-0 bottom-0 h-96 w-96 rounded-full bg-amber-300/10 blur-3xl" />

        <div className="mx-auto flex max-w-7xl flex-col gap-16 py-12">
          <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-amber-300/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.34em] text-amber-200 shadow-[0_20px_60px_rgba(255,173,60,0.12)]">
                About Seatify
              </div>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white md:text-6xl">
                  Redefining how people discover and reserve premium dining experiences.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  Seatify is not just another restaurant booking platform. While most booking apps focus only on showing restaurant listings, Seatify is designed to deliver a smarter, faster, and more immersive booking experience.
                </p>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  We combine elegant design, real-time availability, interactive table selection, and seamless instant reservations to make booking feel effortless.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link href="/restaurants" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_24px_80px_rgba(255,157,43,0.22)] transition hover:brightness-110">
                  Book Your Experience
                </Link>
                <Link href="/booking" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm text-slate-100 transition hover:bg-white/10">
                  Start Reservation
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/70 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <Image
                src={imageSrc}
                alt="Luxury restaurant interior"
                width={1200}
                height={900}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="rounded-[30px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_25px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-300/90">Immersive design</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Designed for exceptional moments</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">Transparent textures, cinematic lighting, and premium motion bring the Seatify experience to life.</p>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-amber-300/80">
              <span className="h-px flex-1 bg-white/10" />
              Why Seatify is Different
              <span className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {benefits.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-300/30 hover:bg-white/10"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-amber-300 text-2xl shadow-[0_20px_50px_rgba(255,161,54,0.2)]">
                    {item.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                  <div className="pointer-events-none absolute right-6 top-6 h-24 w-24 rounded-full bg-amber-500/5 blur-2xl opacity-80" />
                </motion.div>
              ))}
            </div>
          </section>

          <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-amber-300/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.34em] text-amber-200">
                Our Vision
              </div>
              <div className="space-y-5">
                <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  At Seatify, our vision is to make restaurant reservations as smooth and enjoyable as dining itself.
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  Whether it&apos;s a casual lunch, a family dinner, or a special celebration, Seatify helps users reserve the perfect experience in seconds.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-[30px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                  >
                    <p className="text-3xl font-semibold text-amber-200">{stat.value}</p>
                    <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative rounded-[40px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div className="absolute inset-x-0 top-6 h-24 rounded-b-[40px] bg-gradient-to-r from-orange-500/20 via-transparent to-amber-300/15 blur-2xl" />
              <div className="relative space-y-6 pt-10">
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
                  <p className="text-sm uppercase tracking-[0.25em] text-amber-200/90">Experience</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">A cinematic booking environment</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">Every interaction is designed to feel premium, intuitive, and delightfully polished from discovery to confirmation.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                    <p className="uppercase tracking-[0.22em] text-amber-300/90">Fast search</p>
                    <p className="mt-3">Search curated restaurants and unlock available tables instantly.</p>
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                    <p className="uppercase tracking-[0.22em] text-amber-300/90">Smart control</p>
                    <p className="mt-3">Manage bookings in one elegant place with no extra friction.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-950/90 to-slate-900/80 p-10 shadow-[0_40px_120px_rgba(0,0,0,0.5)] backdrop-blur-xl">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-amber-300/90">Final CTA</p>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  Ready to reserve your perfect table?
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                  Experience luxury booking with speed, clarity, and premium motion designed to make every reservation feel exceptional.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Link href="/restaurants" className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-7 py-4 text-sm font-semibold text-slate-950 shadow-[0_24px_80px_rgba(255,157,43,0.24)] transition hover:brightness-110">
                  Book Your Experience
                </Link>
                <Link href="/my-bookings" className="inline-flex min-w-[180px] items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-4 text-sm text-slate-100 transition hover:bg-white/10">
                  View My Bookings
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
