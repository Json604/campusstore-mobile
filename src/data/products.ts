// Local mock catalogue. `price` is a plain number (INR); the ₹ symbol is added only in the UI.
// `categoryId` must match a Category.id from categories.ts (a relationship by id, like a foreign key).
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

const img = (seed: string) => `https://picsum.photos/seed/campus-${seed}/300/200`;

export const products: Product[] = [
  // stationery
  { id: "p-notebook-a4", categoryId: "1", name: "Ruled Notebook A4, 200 pages", price: 120, quantity: "1 notebook", image: img("notebook") },
  { id: "p-gel-pens", categoryId: "1", name: "Smooth Gel Pens (blue)", price: 60, quantity: "Pack of 5", image: img("gelpens") },
  { id: "p-sticky-notes", categoryId: "1", name: "Neon Sticky Notes for Revision", price: 45, quantity: "4 pads", image: img("sticky") },
  // snacks
  { id: "p-instant-noodles", categoryId: "2", name: "Hostel Instant Noodles, masala flavour", price: 70, quantity: "Pack of 4", image: img("noodles") },
  { id: "p-roasted-makhana", categoryId: "2", name: "Roasted Makhana, peri-peri", price: 99, quantity: "80 g", image: img("makhana") },
  // study gear
  { id: "p-desk-lamp", categoryId: "3", name: "Rechargeable LED Desk Lamp", price: 699, quantity: "1 lamp", image: img("lamp") },
  { id: "p-scientific-calc", categoryId: "3", name: "Scientific Calculator", price: 549, quantity: "1 piece", image: img("calculator") },
  { id: "p-laptop-stand", categoryId: "3", name: "Foldable Laptop Stand", price: 899, quantity: "1 stand", image: img("laptopstand") },
  // bottles
  { id: "p-steel-bottle", categoryId: "4", name: "Insulated Steel Bottle", price: 449, quantity: "750 ml", image: img("steelbottle") },
  { id: "p-coffee-mug", categoryId: "4", name: "Ceramic Coffee Mug", price: 199, quantity: "350 ml", image: img("mug") },
  // category "5" (Room Essentials) intentionally has NO products yet: it is the valid-but-empty category used in A5.
];
