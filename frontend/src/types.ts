export type Size = "S" | "M" | "L" | "XL" | "2XL" | "3XL" | "4XL" | "5XL";

export const SIZES: Size[] = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

export interface JerseyLine {
  id: number;
  size: Size | "";
  name: string;
  number: string;
}
