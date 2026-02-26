"use client";

import { useState, useEffect } from "react";
import { useBooking } from "../contexts/BookingContext";
import { SortingButton } from "./SortingButton";
import { Booking } from "../models/Booking";
import {
  getCustomerById,
  getRestaurantBookings,
  RESTAURANT_ID,
} from "../services/apiService";

type BookingWithCustomer = Booking & {
  customer?: {
    name: string;
    lastname: string;
    email: string;
    phone: string;
  };
};

type BookingListProps = {
  isLoggedIn: boolean;
  setisLoggedIn: (value: boolean) => void;
};

export const BookingList = ({
  isLoggedIn,
  setisLoggedIn,
}: BookingListProps) => {
  const { state, dispatch, updateBookingHandler, deleteBookingHandler } =
    useBooking();

  // States för redigering av datum, tid, gäster
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedGuests, setEditedGuests] = useState<number>(0);
  const [editedDate, setEditedDate] = useState<string>("");
  const [editedTime, setEditedTime] = useState<string>("");

  // Få sorterad lista från SortingButton-komponenten:
  const [sortedList, setSortedList] = useState<Booking[]>([]);

  useEffect(() => {
    const fetchBookingsWithCustomer = async () => {
      const bookings = await getRestaurantBookings(RESTAURANT_ID);

      // Lägg till customer lokalt
      const bookingsWithCustomer: BookingWithCustomer[] = await Promise.all(
        bookings.map(async (b) => {
          const customer = await getCustomerById(b.customerId);
          return { ...b, customer };
        }),
      );

      dispatch({ type: "SET_BOOKINGS", payload: bookingsWithCustomer });
    };

    fetchBookingsWithCustomer();
  }, [dispatch]);

  const getSortedList = (list: Booking[]) => {
    setSortedList(list);
  };

  const listToRender: BookingWithCustomer[] =
    sortedList.length > 0
      ? sortedList
      : (state.bookings as BookingWithCustomer[]);

  useEffect(() => {
    if (sortedList.length > 0) {
      setSortedList([...state.bookings]);
    }
  }, [state.bookings]);
  // MÅSTE FÅ OVAN LISTA ATT RENDERA ISTÄLLET FÖR STATE-LISTAN OM MAN SÖKER/SORTERAR MEN ÄNDÅ GÖRA SÅ ATT EDIT-KNAPPARNA FUNGERAR!
  return (
    <>
      <button
        onClick={() => setisLoggedIn(false)}
        className="bg-amber-600 rounded-2xl px-4 py-2 m-4"
      >
        Logga ut admin
      </button>
      <SortingButton sendSortedList={getSortedList} />

      <div className="flex flex-wrap items-center justify-center w-full">
        {/* Visa ett meddelande om inga bokningar finns, annars lista alla bokningar */}
        {listToRender.length === 0 ? (
          <p>Inga bokningar hittades.</p>
        ) : (
          listToRender.map((b) => {
            const isEditing = editingId === b._id;

            return (
              <div
                key={b._id}
                className="flex flex-col w-80 gap-1 p-5 border-2 m-2 border-amber-600 overflow-auto min-w-min"
              >
                {isEditing ? (
                  <>
                    {/* Redigeringsläge */}

                    <label>Antal gäster</label>
                    <input
                      type="number"
                      min={1}
                      max={6}
                      value={editedGuests}
                      onChange={(e) => setEditedGuests(Number(e.target.value))}
                      className="border p-1"
                    />

                    <label>Datum</label>
                    <input
                      type="date"
                      value={editedDate}
                      onChange={(e) => setEditedDate(e.target.value)}
                      className="border p-1"
                    />

                    <label>Tid</label>
                    <select
                      value={editedTime}
                      onChange={(e) => setEditedTime(e.target.value)}
                      className="border p-1"
                    >
                      <option value="18:00">18:00</option>
                      <option value="21:00">21:00</option>
                    </select>

                    <button
                      onClick={() => {
                        updateBookingHandler({
                          ...b, // skickar ett nytt objekt med alla gamla värden, men ändrar de tre som går att redigera
                          numberOfGuests: editedGuests,
                          date: editedDate,
                          time: editedTime,
                        });

                        if (sortedList.length > 0) {
                          const updatedList = sortedList.map((booking) =>
                            booking._id === b._id
                              ? {
                                  ...booking,
                                  numberOfGuests: editedGuests,
                                  date: editedDate,
                                  time: editedTime,
                                }
                              : booking,
                          );

                          setSortedList(updatedList);
                        }

                        setEditingId(null);
                      }}
                      className="bg-green-600 text-white rounded-2xl px-3 py-1 mt-2"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    {/* Visningsläge */}

                    <ul>
                      <li>Booking ID: {b._id}</li>
                      <li>
                        Customer: {b.customer?.name} {b.customer?.lastname}
                      </li>
                      <li>Email: {b.customer?.email}</li>
                      <li>Phone: {b.customer?.phone}</li>
                      <li>Date: {b.date}</li>
                      <li>Time: {b.time}</li>
                      <li>Number of Guests: {b.numberOfGuests}</li>
                    </ul>

                    <button
                      onClick={() => {
                        setEditingId(b._id);
                        setEditedGuests(b.numberOfGuests);
                        setEditedDate(b.date);
                        setEditedTime(b.time);
                      }}
                      className="bg-yellow-600 text-white rounded-2xl px-3 py-1 mt-2"
                    >
                      Update booking
                    </button>

                    <button
                      onClick={() => {
                        const confirmed = window.confirm(
                          "Är du säker på att du vill avboka denna bokning?",
                        );

                        if (confirmed) {
                          deleteBookingHandler(b._id);
                        }
                      }}
                      className="bg-red-600 text-white rounded-2xl px-3 py-1 mt-2"
                    >
                      Cancel booking
                    </button>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );
};
