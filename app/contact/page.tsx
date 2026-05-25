'use client';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white">
      <section
        className="relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(5, 8, 13, 0.85), rgba(5, 8, 13, 0.85)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.22),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="space-y-8">
              <div className="max-w-2xl space-y-4">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-300/90">Contact Seatify</p>
                <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  Need help with your reservation? We are here to help.
                </h1>
                <p className="text-lg leading-8 text-slate-300">
                  Reach out to our premium support team and get fast assistance with table bookings, modifications, or any reservation questions.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-300/30">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-200">Email</p>
                  <p className="mt-4 text-xl font-semibold text-white">support@seatify.com</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-300/30">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-200">Phone</p>
                  <p className="mt-4 text-xl font-semibold text-white">+91 98765 43210</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-300/30">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-200">Location</p>
                  <p className="mt-4 text-xl font-semibold text-white">Bengaluru, India</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-amber-300/30">
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-200">Support</p>
                  <p className="mt-4 text-xl font-semibold text-white">24/7 Booking Assistance</p>
                </div>
              </div>
            </div>

            <div className="rounded-[40px] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
              <div className="rounded-[32px] border border-white/10 bg-[#091017]/90 p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
                <div className="space-y-6">
                  <div className="rounded-[28px] bg-slate-950/80 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.25)]">
                    <label className="text-sm uppercase tracking-[0.3em] text-amber-300">Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/10"
                    />
                  </div>

                  <div className="rounded-[28px] bg-slate-950/80 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.25)]">
                    <label className="text-sm uppercase tracking-[0.3em] text-amber-300">Email</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/10"
                    />
                  </div>

                  <div className="rounded-[28px] bg-slate-950/80 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.25)]">
                    <label className="text-sm uppercase tracking-[0.3em] text-amber-300">Message</label>
                    <textarea
                      rows={5}
                      placeholder="How can we assist you today?"
                      className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/10"
                    />
                  </div>

                  <button
                    type="button"
                    className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-6 py-4 text-sm font-semibold text-slate-950 shadow-[0_25px_70px_rgba(255,146,45,0.28)] transition hover:brightness-110"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#050507]/95 py-6 text-center text-sm text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <p>© Seatify - Smart Table Reservations</p>
        </div>
      </footer>
    </main>
  );
}
