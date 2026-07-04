export type Size = "S" | "M" | "L" | "XL" | "2XL" | "3XL" | "4XL" | "5XL";

export const SIZES: Size[] = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];

export interface JerseyLine {
  size: Size;
  name: string;
  number: string;
}

export interface Order {
  id: string;
  unit: string;
  pic: string;
  createdAt: string;
  jerseys: JerseyLine[];
  unitPrice: number;
  total: number;
}

export interface OrderInput {
  unit: string;
  pic?: string;
  jerseys: { size?: string; name?: string; number?: string }[];
}
