export interface EventCategory {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const eventsData: EventCategory[] = [
  {
    id: "weddings",
    title: "Weddings",
    description: "Grand settings and impeccable service for your most special day.",
    image: "/Images/7.jpeg",
  },
  {
    id: "engagements",
    title: "Engagements",
    description: "Intimate and elegant spaces to begin your journey together.",
    image: "/Images/8.jpeg",
  },
  {
    id: "birthdays",
    title: "Birthdays",
    description: "Celebrate milestones with joy, great food, and beautiful decor.",
    image: "/Images/9.jpeg",
  },
  {
    id: "receptions",
    title: "Receptions",
    description: "Host magnificent reception parties that your guests will remember forever.",
    image: "/Images/10.jpeg",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description: "Professional environments tailored for meetings, conferences, and corporate offsites.",
    image: "/Images/11.jpeg",
  },
  {
    id: "private",
    title: "Private Celebrations",
    description: "Exclusive spaces for private dinners, anniversaries, and family get-togethers.",
    image: "/Images/12.jpeg",
  }
];
