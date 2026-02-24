import { Customer } from "./Customer";

export interface BookingRequest {
  restaurantId: string;
  date: string;
  time: string;
  numberOfGuests: number;
  customer: Customer;
};