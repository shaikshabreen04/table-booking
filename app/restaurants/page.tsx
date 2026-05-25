import Image from 'next/image';
import Link from 'next/link';

type Restaurant = {
  id: number;
  name: string;
  description?: string;
  location?: string;
  address: string;
  openNow: boolean | null;
  placeId: string;
  photoUrl: string;
  rating?: number;
  tableTypes?: Record<string, number>;
};

const DEFAULT_TABLE_TYPES = {
  Standard: 10,
  Window: 4,
  Family: 3,
  Private: 2,
};

export default async function Restaurants() {
  const apiUrl = new URL('/api/restaurants', process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000');
  let restaurants: Restaurant[] = [];

  try {
    const response = await fetch(apiUrl.toString(), { next: { revalidate: 60 } });
    if (response.ok) {
      restaurants = (await response.json()) as Restaurant[];
    }
  } catch (error) {
    console.error('Failed to fetch restaurants from /api/restaurants:', error);
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,174,66,0.16),transparent_28%),linear-gradient(180deg,#050507_0%,#08080c_100%)] text-white">
      <div className="container mx-auto px-6 py-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-orange-300/25 bg-white/5 px-4 py-2 text-sm text-orange-100">Select premium dining venues</div>
            <div className="space-y-4">
              <h1 className="text-5xl font-semibold tracking-tight">Restaurants designed for an elevated dining experience</h1>
              <p className="max-w-xl text-lg leading-8 text-orange-100/80">Browse restaurant listings sourced from real Nellore data, with backup fallback listings if the Google API is unavailable.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/" className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-white transition hover:bg-white/10">Home</Link>
              <Link href="/my-bookings" className="rounded-full border border-orange-300/30 bg-orange-500/10 px-6 py-3 text-sm text-orange-200 transition hover:bg-orange-400/10">My Bookings</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {restaurants.map((restaurant) => {
              const tableTypes = restaurant.tableTypes ?? DEFAULT_TABLE_TYPES;
              const description =
                restaurant.description ?? 'Premium dining, availability details, and reservation guidance.';

              return (
                <div key={restaurant.id} className="rounded-[32px] border border-white/10 bg-slate-950/80 shadow-[0_20px_80px_rgba(0,0,0,0.42)] transition hover:-translate-y-1">
                  <div className="relative overflow-hidden rounded-[32px]">
                    <Image
                      src={restaurant.photoUrl}
                      alt={restaurant.name}
                      width={600}
                      height={420}
                      className="h-56 w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute left-4 bottom-4 rounded-full bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
                      {restaurant.openNow ? 'Open now' : 'Restaurant'}
                    </div>
                  </div>
                  <div className="space-y-4 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-semibold">{restaurant.name}</h2>
                        <p className="text-sm text-slate-400">{restaurant.address}</p>
                      </div>
                      <span className="rounded-3xl bg-amber-300/10 px-3 py-2 text-sm font-semibold text-amber-200">
                        {restaurant.rating?.toFixed(1)} ★
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-300">{description}</p>
                    <div className="grid gap-3 rounded-[28px] bg-white/5 p-4 text-sm text-slate-200">
                      <p>
                        <span className="font-medium text-white">Tables</span>:{' '}
                        {Object.entries(tableTypes)
                          .map(([type, qty]) => `${type} ${qty}`)
                          .join(', ')}
                      </p>
                      <p className="text-slate-400">Premium dining, availability details, and reservation guidance.</p>
                    </div>
                    <Link
                      href={`/booking?restaurantId=${restaurant.id}`}
                      className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                    >
                      Reserve table
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
