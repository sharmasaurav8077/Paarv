export type GalleryCategory = "ALL" | "BANQUET" | "WEDDINGS" | "EVENTS" | "DINING" | "CELEBRATIONS";

export interface GalleryImage {
  id: string;
  src: string;
  category: GalleryCategory;
  alt: string;
}

export const galleryData: GalleryImage[] = [
  { id: "g1", src: "/Images/1.jpeg", category: "BANQUET", alt: "Paarv Exterior" },
  { id: "g2", src: "/Images/2.jpeg", category: "CELEBRATIONS", alt: "Wedding Setup" },
  { id: "g3", src: "/Images/3.jpeg", category: "EVENTS", alt: "Event Setup" },
  { id: "g4", src: "/Images/4.jpeg", category: "DINING", alt: "Fine Dining Setup" },
  { id: "g5", src: "/Images/5.jpeg", category: "BANQUET", alt: "Event Celebration" },
  { id: "g6", src: "/Images/6.jpeg", category: "WEDDINGS", alt: "Wedding Decor" },
  { id: "g7", src: "/Images/7.jpeg", category: "CELEBRATIONS", alt: "Wedding Reception" },
  { id: "g8", src: "/Images/8.jpeg", category: "DINING", alt: "Culinary Experience" },
  { id: "g9", src: "/Images/9.jpeg", category: "BANQUET", alt: "Corporate Event Setup" },
  { id: "g10", src: "/Images/10.jpeg", category: "CELEBRATIONS", alt: "Event Detail" },
  { id: "g11", src: "/Images/11.jpeg", category: "EVENTS", alt: "Gathering Detail" },
  { id: "g12", src: "/Images/12.jpeg", category: "BANQUET", alt: "Decor Detail" },
  { id: "g13", src: "/Images/13.jpeg", category: "CELEBRATIONS", alt: "Wedding Detail" },
  { id: "g14", src: "/Images/14.jpeg", category: "DINING", alt: "Dining Detail" },
  { id: "g15", src: "/Images/15.jpeg", category: "BANQUET", alt: "Celebration" },
  { id: "g16", src: "/Images/16.jpeg", category: "EVENTS", alt: "Lobby Area" },
];
