import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import bookingsJson from '@/data/bookings.json';

const BOOKINGS_TABLE = 'bookings';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const phone = url.searchParams.get('phone');
  const restaurantId = url.searchParams.get('restaurantId');
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    return NextResponse.json(bookingsJson);
  }

  let query = supabase.from(BOOKINGS_TABLE).select('*');
  if (phone) {
    query = query.eq('customerPhone', phone);
  }
  if (restaurantId) {
    query = query.eq('restaurantId', Number(restaurantId));
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data ?? []);
}

export async function POST(request: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 500 });
  }

  const payload = await request.json();
  const requiredFields = [
    'customerName',
    'customerPhone',
    'restaurantId',
    'restaurantName',
    'date',
    'timeSlot',
    'guests',
    'tableType',
    'status',
  ];

  for (const field of requiredFields) {
    if (payload[field] === undefined || payload[field] === null) {
      return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 });
    }
  }

  const { data, error } = await supabase.from(BOOKINGS_TABLE).insert([payload]).select();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data?.[0] ?? payload);
}

export async function PATCH(request: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase is not configured.' }, { status: 500 });
  }

  const payload = await request.json();
  const { id, status } = payload;

  if (id === undefined || status === undefined) {
    return NextResponse.json({ error: 'Missing booking id or status.' }, { status: 400 });
  }

  const { data, error } = await supabase.from(BOOKINGS_TABLE).update({ status }).eq('id', id).select();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data?.[0] ?? null);
}
