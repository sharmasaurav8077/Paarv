export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number; // 1 to 5
}

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan & Priya",
    text: "Our wedding at PAARV was nothing short of magical. The staff went above and beyond to make our special day perfect. The venue is breathtaking.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Amit Sharma",
    text: "Hosted our annual corporate event here. The facilities are top-notch, the food was exquisite, and the service was highly professional. Highly recommended.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Neha Gupta",
    text: "A truly luxurious experience. The event spaces are spacious, elegant, and comfortable. The serene environment was the highlight of our event.",
    rating: 5,
  }
];
