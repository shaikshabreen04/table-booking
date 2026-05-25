import BookingClient from './BookingClient';

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ restaurantId?: string }>;
}) {
  const params = await searchParams;
  const restaurantId = params?.restaurantId || '';
  return <BookingClient restaurantId={restaurantId} />;
}
