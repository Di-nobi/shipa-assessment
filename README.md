# Shipment Event Tracker

A TypeScript implementation for processing shipment scan events and determining the latest status of each shipment.

## Overview

In a shipment tracking system, drivers and logistics operations generate scan events as shipments move through different stages.

These events may:
- Arrive out of chronological order.
- Be received more than once.
- Belong to different shipments.

This implementation processes the events, ignores duplicate event IDs, and determines the latest status for each shipment based on its timestamp.

## How It Works

The solution uses two JavaScript data structures:

- **Set:** Tracks previously processed event IDs to prevent duplicate processing.
- **Map:** Maintains the latest event associated with each shipment.

For every event, the algorithm checks whether its ID has already been processed. If not, it compares its timestamp with the latest recorded event for that shipment and updates the record when necessary.

## Requirements

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/Di-nobi/shipa-assessment.git
cd shipment-tracker
```

Install dependencies:

```bash
npm install
```

## Running the Solution

Execute the TypeScript file using `tsx`:

```bash
npx tsx index.ts
```

## Example

**Input:**

```typescript
const events = [
  { eventId: "e1", shipmentId: "S1", status: "picked_up", time: "09:00" },
  { eventId: "e2", shipmentId: "S1", status: "in_transit", time: "11:00" },
  { eventId: "e2", shipmentId: "S1", status: "in_transit", time: "11:00" },
  { eventId: "e3", shipmentId: "S2", status: "picked_up", time: "10:00" },
  { eventId: "e4", shipmentId: "S1", status: "delivered", time: "15:00" }
];
```

**Expected output:**

```json
{
  "S1": "delivered",
  "S2": "picked_up"
}
```

## Complexity Analysis

Let `n` represent the total number of input events.

- **Time Complexity:** O(n) expected, since each event is processed once with expected constant-time Set and Map operations.
- **Space Complexity:** O(n) worst case, for storing processed event IDs and the latest event for each shipment.

## Assumptions

- Event IDs are globally unique.
- Events contain valid timestamps in `HH:mm` format.
- When two events for the same shipment have identical timestamps, the first encountered event is retained.

---

**Language:** TypeScript