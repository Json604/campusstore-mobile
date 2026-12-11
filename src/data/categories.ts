// TEMPORARY (A9 checkpoint): local data is only used by the category detail screen until A10.
// Ids are aligned with the seeded Supabase category ids (1-5). Home now loads categories from Supabase.
// Local mock data for CampusStore (A2). `image` is a remote URL; CategoryCard shows a text fallback if it cannot load.
export type { Category } from "../types/category";
import type { Category } from "../types/category";

export const categories: Category[] = [
  { id: "1", name: "Stationery & Notebooks", image: "https://picsum.photos/seed/campus-stationery/320/220" },
  { id: "2", name: "Late-Night Snacks", image: "https://picsum.photos/seed/campus-snacks/320/220" },
  { id: "3", name: "Study Gear", image: "https://picsum.photos/seed/campus-studygear/320/220" },
  { id: "4", name: "Bottles & Mugs", image: "https://picsum.photos/seed/campus-bottles/320/220" },
  { id: "5", name: "Room Essentials", image: "https://picsum.photos/seed/campus-room/320/220" },
];
