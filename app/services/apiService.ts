import { Booking } from "../models/Booking";
import { BookingRequest } from "../models/BookingRequest";
import { Customer } from "../models/Customer";

const BASE_URL = "https://school-restaurant-api.azurewebsites.net";
export const RESTAURANT_ID = "6996e4db1f79230601108da8"; 

// Typsäker handleResponse
export const handleResponse = async <T>(response: Response): Promise<T> => {
  // Läs alltid body EN gång
  const text = await response.text();

  // Om body finns, parse till JSON, annars returnera null
  const data: T = text ? JSON.parse(text) : null;

  // Om statuskod inte OK, kasta ett generiskt fel
  if (!response.ok) {
    throw new Error("Request failed");
  }

  return data;
};

/**
 * Skapa en ny bokning
 */
export const createBooking = async (
  booking: BookingRequest
): Promise<Booking> => {
  const response = await fetch(`${BASE_URL}/booking/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });

  return handleResponse<Booking>(response);
};

/**
 * Hämta alla bokningar för en restaurang
 */
export const getRestaurantBookings = async (
  restaurantId: string
): Promise<Booking[]> => {
  const response = await fetch(
    `${BASE_URL}/booking/restaurant/${restaurantId}`
  );

  return handleResponse<Booking[]>(response);
};

/**
 * Ta bort en bokning
 */
export const deleteBooking = async (bookingId: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/booking/delete/${bookingId}`, {
    method: "DELETE",
  });

  await handleResponse<void>(response);
};

/**
 * Uppdatera en bokning (datum, tid, antal gäster)
 */
export const updateBooking = async (
  booking: Booking
): Promise<Booking> => {
  const response = await fetch(
    `${BASE_URL}/booking/update/${booking._id}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...booking,
        id: booking._id,
      }),
    }
  );

  return handleResponse<Booking>(response);
};

/**
 * Hämta en kund via ID
 */
export const getCustomerById = async (
  customerId: string
): Promise<Customer> => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}`
  );

  return handleResponse<Customer>(response);
};