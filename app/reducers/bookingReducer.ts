import { Booking } from "../models/Booking";

/* ========= STATE ========= */

// Beskriver hur vår globala booking-state ska se ut
export interface BookingState {
  bookings: Booking[];
}

// Startvärdet för reducern (inga bokningar när appen startar)
export const initialState: BookingState = {
  bookings: [],
};

/* ========= ACTIONS ========= */

export type BookingAction =
  | { type: "SET_BOOKINGS"; payload: Booking[] }
  | { type: "ADD_BOOKING"; payload: Booking }
  | { type: "UPDATE_BOOKING"; payload: Booking }
  | { type: "DELETE_BOOKING"; payload: string };

/* ========= REDUCER ========= */

export const bookingReducer = (
  state: BookingState,
  action: BookingAction
): BookingState => {
  switch (action.type) {
    case "SET_BOOKINGS":
      return { bookings: action.payload };

    case "ADD_BOOKING":
      return { bookings: [...state.bookings, action.payload] };

    case "UPDATE_BOOKING":
      return {
        bookings: state.bookings.map((b) =>
          b._id === action.payload._id ? action.payload : b
        ),
      };

    case "DELETE_BOOKING":
      return {
        bookings: state.bookings.filter((b) => b._id !== action.payload),
      };

    default:
      return state;
  }
};