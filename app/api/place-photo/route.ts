import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const ref = url.searchParams.get('ref');
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!ref) {
    return NextResponse.json({ error: 'Missing photo reference' }, { status: 400 });
  }

  if (!apiKey) {
    return NextResponse.json({ error: 'Google API key not configured' }, { status: 500 });
  }

  const photoResponse = await fetch(
    `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photoreference=${encodeURIComponent(ref)}&key=${apiKey}`,
  );

  if (!photoResponse.ok) {
    return NextResponse.json({ error: 'Failed to fetch photo from Google' }, { status: photoResponse.status });
  }

  const contentType = photoResponse.headers.get('content-type') ?? 'image/jpeg';
  return new Response(photoResponse.body, {
    status: photoResponse.status,
    headers: { 'Content-Type': contentType },
  });
}
