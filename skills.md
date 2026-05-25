---
name: restaurant-booking-policy
description: Rules and workflow for DineEasy restaurant table booking, OTP verification, slot validation, and partner dashboard management.
---

# DineEasy Restaurant Booking Skill

Use this skill whenever the task involves restaurant listing, table booking, booking confirmation, OTP verification, customer bookings, partner dashboard, Supabase booking data, or booking status management.

---

## 1. Booking Domain Rules

DineEasy is a restaurant table booking application.

The customer flow should feel like a real food/restaurant app:

```text
browse restaurants
↓
select restaurant
↓
choose date/time/table
↓
verify OTP
↓
confirm booking
```

Customers should not see partner/admin controls.

---

## 2. Customer Booking Rules

Customers can:

- browse restaurants without login
- view restaurant details
- choose date
- choose time slot
- choose guests
- choose table type
- confirm booking after OTP verification
- view bookings by mobile OTP
- cancel bookings

Rules:

- Do not force login before browsing.
- OTP appears only when confirming booking.
- Mock OTP is always `1234`.
- Customer phone number is required for booking.
- Customer name is required after OTP verification.

---

## 3. Partner Dashboard Rules

Restaurant partners can:

- login through `/partner`
- view bookings in `/partner-dashboard`
- search bookings
- update booking status
- see available/occupied tables

Partner credentials:

```text
email: partner@dineeasy.com
password: partner123
```

Rules:

- Partner links must not appear in customer UI.
- Partner dashboard must be separate from customer pages.
- Partner dashboard should look like internal SaaS/admin UI.

---

## 4. Slot Validation Rules

When validating bookings:

- same restaurant
- same date
- same time slot
- same table type

should not be double-booked if status is confirmed.

Cancelled bookings should not block slots.

Completed bookings should remain in history.

---

## 5. Guest Count Rules

Guest count must be:

```text
minimum: 1
maximum: 10
```

If guests exceed 10, show validation error.

---

## 6. Booking Status Rules

Allowed statuses:

```text
confirmed
cancelled
completed
```

Status behavior:

- confirmed → active reservation
- cancelled → frees table slot
- completed → past booking, kept in history

---

## 7. Table Type Rules

Supported table types:

```text
Standard
Window
Family
Private
```

Default table availability fallback:

```ts
{
  Standard: 10,
  Window: 4,
  Family: 3,
  Private: 2
}
```

Use this fallback if external restaurant data does not include table data.

---

## 8. Supabase Rules

Use Supabase for:

- restaurants
- tables
- bookings

Rules:

- customer booking insert goes into bookings table
- partner dashboard fetches from bookings table
- never expose service role key to frontend
- use server route for sensitive operations
- handle missing environment variables clearly

Required environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

---

## 9. UI Rules

Maintain DineEasy style:

- dark luxury theme
- orange/gold highlights
- restaurant images
- glassmorphism
- 3D cards
- smooth motion
- premium spacing

Do not:

- create plain CRUD UI
- remove images
- leave blank phone screens
- show admin links to customers
- change UI when only data logic is requested

---

## 10. Error Handling Rules

Always handle:

- invalid OTP
- missing phone
- missing customer name
- invalid guests
- unavailable slot
- failed Supabase insert
- failed booking fetch
- empty restaurant data

Return user-friendly messages.

---

## 11. Developer Behavior

When asked to fix data/API errors:

- do not redesign UI
- do not change Tailwind classes
- only fix logic
- preserve existing layout

When asked to redesign UI:

- keep booking logic safe
- keep Supabase integration
- maintain customer/partner separation