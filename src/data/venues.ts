export interface Venue {
  id: string;
  name: string;
  capacity: string;
  eventTypes: string[];
  facilities: string[];
  image: string;
}

export const venuesData: Venue[] = [
  {
    id: "grand-ballroom",
    name: "The Grand Ballroom",
    capacity: "Up to 500 Guests", // Placeholder
    eventTypes: ["Weddings", "Large Receptions", "Corporate Gala"],
    facilities: ["Spacious Dance Floor", "Advanced AV System", "Custom Decor Support"],
    image: "/Images/4.jpeg",
  },
  {
    id: "royal-courtyard",
    name: "Royal Courtyard",
    capacity: "Up to 300 Guests", // Placeholder
    eventTypes: ["Open-air Weddings", "Evening Parties", "Cocktail Events"],
    facilities: ["Outdoor Setting", "Fairy Light Canopy", "Live Catering Stations"],
    image: "/Images/5.jpeg",
  },
  {
    id: "intimate-hall",
    name: "Elegance Hall",
    capacity: "Up to 100 Guests", // Placeholder
    eventTypes: ["Engagements", "Birthdays", "Corporate Meetings"],
    facilities: ["Climate Control", "Flexible Seating", "Dedicated Service"],
    image: "/Images/6.jpeg",
  },
  {
    id: "signature-celebration-space",
    name: "Signature Celebration Space",
    capacity: "Event Specific Capacity", // Placeholder
    eventTypes: ["Memorable Celebrations", "Special Occasions"],
    facilities: ["Beautifully designed setting", "Premium Layout", "Customized Arrangements"],
    image: "/Images/7.jpeg",
  }
];
