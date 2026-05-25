# Book Table Command

This command allows a user to book a table for a specific time slot.

## Usage
```
book-table --guest-count <number> --slot <time-slot>
```

- **guest-count**: Number of guests (1‑10).
- **slot**: One of the predefined time slots (12 PM, 1 PM, 2 PM, 6 PM, 7 PM, 8 PM, 9 PM).

The command validates the input, checks availability, and records the booking in the local JSON datastore.

## Example
```
book-table --guest-count 4 --slot "7 PM"
```
