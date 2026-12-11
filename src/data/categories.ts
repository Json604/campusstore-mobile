// Local mock data for CampusStore (A2). `image` is a remote URL; CategoryCard shows a text fallback if it cannot load.
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: "stationery", name: "Stationery & Notebooks", image: "https://picsum.photos/seed/campus-stationery/320/220" },
  { id: "snacks", name: "Late-Night Snacks", image: "https://picsum.photos/seed/campus-snacks/320/220" },
  { id: "study-gear", name: "Study Gear", image: "https://picsum.photos/seed/campus-studygear/320/220" },
  { id: "bottles", name: "Bottles & Mugs", image: "https://picsum.photos/seed/campus-bottles/320/220" },
  { id: "room", name: "Room Essentials", image: "https://picsum.photos/seed/campus-room/320/220" },
];
