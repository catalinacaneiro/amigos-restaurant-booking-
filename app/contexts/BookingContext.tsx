"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";

import { Booking } from "../models/Booking";
import {
  getRestaurantBookings,
  createBooking,
  updateBooking,
  deleteBooking,
  RESTAURANT_ID,
  getCustomerById,
} from "../services/apiService";

import {
  bookingReducer,
  initialState,
  BookingState,
  BookingAction,
} from "../reducers/bookingReducer";
import { BookingRequest } from "../models/BookingRequest";

/* ========= CONTEXT TYPE ========= */

interface BookingContextType {
  state: BookingState;
  getBookingsHandler: () => Promise<void>;
  createBookingHandler: (booking: BookingRequest) => Promise<void>;
  updateBookingHandler: (booking: Booking) => Promise<void>;
  deleteBookingHandler: (id: string) => Promise<void>;
  dispatch: React.Dispatch<BookingAction>;
}

const BookingContext = createContext<BookingContextType>(
  {} as BookingContextType,
);

/* ========= PROVIDER ========= */

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  /* ========= HANDLERS ========= */

  const getBookingsHandler = async () => {
    const bookings = await getRestaurantBookings(RESTAURANT_ID);

    const bookingWithCustomer = await Promise.all(
      bookings.map(async (b) => {
        const customer = await getCustomerById(b.customerId);
        return { ...b, customer };
      }),
    );

    dispatch({ type: "SET_BOOKINGS", payload: bookingWithCustomer });
  };

  /* Load bookings */
  useEffect(() => {
    getBookingsHandler();
  }, []);

  const createBookingHandler = async (booking: BookingRequest) => {
    const created = await createBooking(booking);
    dispatch({ type: "ADD_BOOKING", payload: created });
  };

  const updateBookingHandler = async (booking: Booking) => {
    const updated = await updateBooking(booking);

    if (!updated) {
      // Om backend returnerar null, använd den bokning vi skickade
      dispatch({ type: "UPDATE_BOOKING", payload: booking });
      return;
    }

    dispatch({ type: "UPDATE_BOOKING", payload: updated });
  };

  const deleteBookingHandler = async (id: string) => {
    await deleteBooking(id);
    dispatch({ type: "DELETE_BOOKING", payload: id });
  };

  return (
    <BookingContext.Provider
      value={{
        state,
        getBookingsHandler,
        createBookingHandler,
        updateBookingHandler,
        deleteBookingHandler,
        dispatch,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

/* ========= CUSTOM HOOK ========= */

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking måste användas i BookingProvider");
  }
  return context;
};
