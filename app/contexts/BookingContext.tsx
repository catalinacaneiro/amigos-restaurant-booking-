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
} from "../services/apiService";

import {
  bookingReducer,
  initialState,
  BookingState,
} from "../reducers/bookingReducer";
import { BookingRequest } from "../models/BookingRequest";

/* ========= CONTEXT TYPE ========= */

interface BookingContextType {
  state: BookingState;
  createBookingHandler: (booking: BookingRequest) => Promise<void>;
  updateBookingHandler: (booking: Booking) => Promise<void>;
  deleteBookingHandler: (id: string) => Promise<void>;
}

const BookingContext = createContext<BookingContextType>(
  {} as BookingContextType,
);

/* ========= PROVIDER ========= */

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  /* Load bookings */
  useEffect(() => {
    const fetchData = async () => {
      const data = await getRestaurantBookings(RESTAURANT_ID);
      dispatch({ type: "SET_BOOKINGS", payload: data });
    };
    fetchData();
  }, []);

  /* ========= HANDLERS ========= */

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
        createBookingHandler,
        updateBookingHandler,
        deleteBookingHandler,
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
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return context;
};
