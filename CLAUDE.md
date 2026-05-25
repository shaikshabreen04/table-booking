# DineEasy Restaurant Table Booking - AI Developer Guide

This file serves as the system memory, architecture guide, rules, and development instructions for the DineEasy Restaurant Table Booking repository.

---

## 1. Project Overview

**DineEasy** is a premium 3D restaurant table booking web application.

The application allows customers to browse restaurants, select a date and time slot, choose table type, verify using OTP, and confirm table bookings.

Restaurant partners use a separate internal dashboard to manage reservations, table availability, booking status, and customer details.

The project is designed like a real-world food/restaurant booking platform similar to Zomato, Swiggy Dining, OpenTable, and restaurant partner dashboards.

---

## 2. Tech Stack

- **Framework:** Next.js App Router
- **Library:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Backend:** Supabase PostgreSQL
- **Database Client:** `@supabase/supabase-js`
- **Authentication:** Mock OTP for customers, mock partner login
- **Linting:** ESLint

---

## 3. Folder Structure

```text
table-booking/
├── app/
│   ├── restaurants/
│   ├── booking/
│   ├── my-bookings/
│   ├── partner/
│   ├── partner-dashboard/
│   ├── about-us/
│   ├── contact/
│   ├── api/
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx
│
├── components/
│   ├── RestaurantCard.tsx
│   ├── BookingForm.tsx
│   ├── BookingCard.tsx
│   ├── AdminStats.tsx
│   └── AdminBookingTable.tsx
│
├── lib/
│   ├── supabase.ts
│   └── supabaseAdmin.ts
│
├── public/
├── package.json
├── tsconfig.json
└── CLAUDE.md
```

---

## 4. Application Roles

### Customer

Customers can:

- Browse restaurants without login
- View restaurant details
- Choose date, time slot, guests, and table type
- Verify booking using mock OTP
- Confirm table booking
- View their bookings
- Cancel bookings

Customer login should only appear during booking confirmation or my-bookings verification.

---

### Restaurant Partner

Restaurant partners can:

- Login through a separate partner portal
- View all bookings
- View available and occupied tables
- Search bookings
- Update booking status
- Monitor booking activity

Partner routes should not be shown in customer UI.

---

## 5. Route Rules

Customer routes:

```text
/                 → Landing page
/restaurants      → Restaurant listing
/booking          → Booking flow
/my-bookings      → Customer booking history
/about-us         → About page
/contact          → Contact page
```

Partner routes:

```text
/partner          → Partner login
/partner-dashboard → Partner dashboard
```

Rules:

- Do not show partner/admin links in customer navbar or footer.
- Customer app and partner portal must stay separate.
- Partner dashboard is accessed only through `/partner`.

---

## 6. Supabase Database Rules

The project uses Supabase PostgreSQL.

Tables:

### restaurants

Stores restaurant details.

Fields:

- id
- name
- location
- rating
- image_url
- description
- created_at

---

### tables

Stores restaurant table details.

Fields:

- id
- restaurant_id
- table_number
- table_type
- capacity
- status
- created_at

Allowed table status:

```text
available
occupied
reserved
```

---

### bookings

Stores customer reservations.

Fields:

- id
- restaurant_id
- customer_name
- phone
- email
- booking_date
- time_slot
- guests
- table_type
- status
- created_at

Allowed booking status:

```text
confirmed
cancelled
completed
```

---

## 7. Database Access Rules

Rules:

- Use Supabase for real booking data.
- Use centralized Supabase clients from `lib/`.
- Never expose the service role key to client components.
- Use service role key only in server-side API routes.
- Do not initialize Supabase repeatedly inside components.
- Keep database logic inside API routes or server-safe utilities.

Environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

---

## 8. Customer Booking Flow

Customer flow:

```text
Browse website
↓
Open restaurants page
↓
Select restaurant
↓
Choose booking details
↓
Click Confirm Booking
↓
OTP modal appears
↓
Enter mock OTP 1234
↓
Enter customer details
↓
Booking saved to Supabase
↓
Confirmation shown
```

Rules:

- Customers should not be forced to login before browsing.
- OTP should appear only during confirmation.
- Mock OTP is `1234`.
- Booking confirmation must show booking ID, restaurant, date, time, guests, and table type.

---

## 9. Partner Dashboard Flow

Partner flow:

```text
Open /partner
↓
Login using mock credentials
↓
Redirect to /partner-dashboard
↓
View bookings
↓
Manage booking statuses
```

Mock credentials:

```text
email: partner@dineeasy.com
password: partner123
```

Rules:

- Partner login must not be visible on public customer pages.
- Partner dashboard should look like an internal business dashboard.
- Partner dashboard should fetch bookings from Supabase.

---

## 10. UI Design Rules

DineEasy must maintain a premium 3D luxury restaurant design.

Visual style:

- dark luxury theme
- orange/gold gradients
- restaurant ambience
- glassmorphism
- rounded-3xl cards
- realistic shadows
- 3D phone mockups
- floating animated elements
- premium app showcase style

Avoid:

- plain CRUD UI
- empty black phone mockups
- basic white backgrounds
- broken spacing
- visible admin links in customer pages
- random redesigns

---

## 11. Animation Rules

Use Framer Motion for:

- floating phones
- card hover lift
- fade-in sections
- smooth page reveals
- subtle parallax effects
- glow animations

Rules:

- animations should feel premium, not distracting
- do not break responsiveness
- keep performance reasonable

---

## 12. TypeScript Rules

Rules:

- Use strict TypeScript.
- Avoid `any`.
- Define interfaces for restaurants, bookings, tables, and forms.
- Use optional chaining when handling external data.
- Provide fallback values for missing external data.

Example:

```ts
restaurant.description ?? "Premium dining experience."
```

---

## 13. Client Component Rules

If a component uses:

- `useState`
- `useEffect`
- event handlers
- browser APIs
- Framer Motion client interactions

Add:

```ts
'use client';
```

at the top.

---

## 14. Data Handling Rules

Restaurant data may come from:

- Supabase
- OpenStreetMap / Overpass API
- fallback data

Rules:

- Keep UI unchanged when changing data source.
- If external APIs fail, use fallback data.
- Never allow missing fields to crash UI.
- Always provide fallback images, rating, description, and table types.

Default table types:

```ts
{
  Standard: 10,
  Window: 4,
  Family: 3,
  Private: 2
}
```

---

## 15. Booking Logic Rules

Rules:

- Guest count must be between 1 and 10.
- Same table type and same time slot should not be double-booked.
- Cancelled bookings should free the slot.
- Confirmed bookings should appear in partner dashboard.
- Completed bookings should remain visible in history.
- Customer can cancel only their own bookings.

---

## 16. Error Handling Rules

Always handle:

- Supabase connection errors
- missing environment variables
- failed booking insert
- failed booking fetch
- external API failure
- invalid OTP
- invalid guest count
- missing customer details
- missing restaurant data

Rules:

- never fail silently
- show user-friendly error messages
- log technical errors only on server side

---

## 17. Reusable Component Rules

Reusable components belong in:

```text
components/
```

Rules:

- keep components focused
- avoid duplicate UI
- use props properly
- preserve existing design system
- do not rewrite unrelated components

---

## 18. API Route Rules

API routes belong in:

```text
app/api/
```

Rules:

- return JSON consistently
- handle errors with clear status codes
- never expose secret keys
- validate request body
- use Supabase admin only on server side

---

## 19. Performance Rules

Maintain:

- optimized images
- responsive layouts
- minimal unnecessary re-renders
- proper loading states
- efficient data fetching

Avoid:

- repeated API calls
- huge unnecessary client state
- broken image aspect ratios

---

## 20. Essential Developer Instructions

When working in this repository:

1. Preserve the premium DineEasy UI.
2. Do not convert the app into a basic CRUD UI.
3. Do not expose partner/admin links on customer pages.
4. Keep customer and partner flows separate.
5. Use Supabase for bookings and partner dashboard data.
6. Keep OTP mock flow as `1234`.
7. Preserve dark luxury 3D styling.
8. Use real restaurant images or fallback Unsplash images.
9. Handle missing data safely.
10. Keep TypeScript strict.
11. Run lint/build after changes.
12. Do not break existing routes.

---

## 21. Claude Execution Rules

When modifying code:

- do not create only a plan
- directly edit files when asked
- do not change UI unless requested
- do not rewrite unrelated files
- preserve architecture
- preserve business logic
- preserve responsive layout
- fix errors completely
- keep production-ready code