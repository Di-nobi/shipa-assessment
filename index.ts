interface ScanEvent {
  eventId: string;
  shipmentId: string;
  status: string;
  time: string;
}

function timeToMinutes(time: string): number { //function for converting to minutes
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function getLatestShipmentStatuses(
  events: ScanEvent[]
): Record<string, string> {

  const processedEvents = new Set<string>();

  const latestEvents = new Map<string, ScanEvent>();

  for (const event of events) {
    // this ignoes duplicate evnts
    if (processedEvents.has(event.eventId)) {
      continue;
    }

    processedEvents.add(event.eventId);

    const current = latestEvents.get(event.shipmentId);

    // Keep only the latest event for each shipment
    if (!current || timeToMinutes(event.time) > timeToMinutes(current.time)) {
      latestEvents.set(event.shipmentId, event);
    }
  }

  return Object.fromEntries(
    Array.from(latestEvents.entries()).map(
      ([shipmentId, event]) => [shipmentId, event.status]
    )
  );
}

//testing
const events: ScanEvent[] = [
  {
    eventId: "e1",
    shipmentId: "S1",
    status: "picked_up",
    time: "09:00"
  },
  {
    eventId: "e2",
    shipmentId: "S1",
    status: "in_transit",
    time: "11:00"
  },
  {
    eventId: "e2",
    shipmentId: "S1",
    status: "in_transit",
    time: "11:00"
  },
  {
    eventId: "e3",
    shipmentId: "S2",
    status: "picked_up",
    time: "10:00"
  },
  {
    eventId: "e4",
    shipmentId: "S1",
    status: "delivered",
    time: "15:00"
  }
];

console.log(getLatestShipmentStatuses(events));