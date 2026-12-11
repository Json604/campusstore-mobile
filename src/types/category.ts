// App-level category type. The database id is a number; it is normalised to a string for routing and React keys.
export type Category = {
  id: string;
  name: string;
  image: string;
};
