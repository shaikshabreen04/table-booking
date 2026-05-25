# Restaurant Booking Policy

## Guest Count
- Minimum guests: 1
- Maximum guests: 10

## Time Slots
- 12 PM
- 1 PM
- 2 PM
- 6 PM
- 7 PM
- 8 PM
- 9 PM

## Booking Rules
- A table cannot be booked for the same slot by multiple guests.
- Cancelled bookings free up the slot for new bookings.
- Booking statuses: `Confirmed`, `Cancelled`, `Completed`.

## Status Transitions
- New bookings start as `Confirmed`.
- Users can cancel a booking, moving it to `Cancelled`.
- After the reservation time passes without cancellation, the status becomes `Completed`.
