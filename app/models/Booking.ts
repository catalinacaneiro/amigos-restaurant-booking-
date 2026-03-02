export interface Booking {
  _id: string;
  restaurantId: string;
  date: string; // YYYY-MM-DD
  time: string;
  numberOfGuests: number;
  customerId: string;
}