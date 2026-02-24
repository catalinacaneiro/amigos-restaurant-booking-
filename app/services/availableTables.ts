import { Booking } from "../models/Booking";

const TOTAL_TABLES = 15;

/**
 * Returnerar alla bokningar för ett specifikt datum och tid
 */
export const getBookingsForDateAndTime = (
  bookings: Booking[],
  date: string,
  time: string
) => {
  return bookings.filter(
    (booking) => booking.date === date && booking.time === time
  );
};

/**
 * Returnerar antal bokade bord för ett specifikt datum och tid
 */
export const getBookedTablesCount = (
  bookings: Booking[],
  date: string,
  time: string
) => {
  return getBookingsForDateAndTime(bookings, date, time).length;
};

/**
 * Returnerar antalet lediga bord för ett specifikt datum och tid
 */
export const getAvailableTablesCount = (
  bookings: Booking[],
  date: string,
  time: string
) => {
  return TOTAL_TABLES - getBookedTablesCount(bookings, date, time);
};

/**
 * Returnerar true om det inte finns några lediga bord för ett specifikt datum och tid
 */
export const isFullyBooked = (
  bookings: Booking[],
  date: string,
  time: string
) => {
  return getAvailableTablesCount(bookings, date, time) <= 0;
};