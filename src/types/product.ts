// App-level product type. `category_id` mirrors the database column name (A10: replaces the old local `categoryId`).
// The database returns numeric ids; they are normalised to strings, and `price` to a number, when rows are mapped.
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};
