export interface Car {
  id: number;
  brand: string;
  model: string;
  category: string;
  seats: number;
  transmission: string;
  fuel: string;
  pricePerDay: number;
  image: string | null;
  description: string | null;
}
