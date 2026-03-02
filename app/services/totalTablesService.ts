import { Booking } from "../models/Booking";

const normalizeDate = (value?: string) => (value ? value.split("T")[0] : "");
const normalizeTime = (value?: string) => (value ? value.slice(0, 5) : "");

const getGuestCount = (booking: Booking) => {
  if ("numberOfGuests" in booking) {
    return booking.numberOfGuests;
  }
  const legacy = booking as Booking & { numberOfGuest?: number };
  return legacy.numberOfGuest ?? 0;
};

export const TablesLogic = (
  bookings: Booking[],
  date: string,
  persons: number,
  time: string,
) => {
  const totalTablesToBook = 15;
  const tablesNeeded = Math.ceil(persons / 6);

  const filterBookings = bookings.filter(
    (booking) =>
      normalizeDate(booking.date) === date &&
      normalizeTime(booking.time) === time,
  );

  let tablesBooked = 0;

  filterBookings.forEach((booking) => {
    tablesBooked += Math.ceil(getGuestCount(booking) / 6);
  });

  const tablesLeft = totalTablesToBook - tablesBooked;

  return tablesLeft > 0 && tablesLeft >= tablesNeeded;
};

export default TablesLogic;
