"use client";

import { useMemo, useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { sv } from "date-fns/locale";
import {
  DEFAULT_MOCK_SLOTS,
  DEFAULT_MOCK_TIMINGS,
  ReservationDate,
  sampleReservationDates,
} from "../models/SampleDataCalendar";

registerLocale("sv", sv);

const normalizeDate = (date: Date): Date => {
  const normalizedDate = new Date(date);
  normalizedDate.setHours(0, 0, 0, 0);
  return normalizedDate;
};


// 
export const BookingForm = () => {
  const [name, setName] = useState<string>("");
  const [partySize, setPartySize] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null); // 
  const [selectedTiming, setSelectedTiming] = useState<string>("");
  const [bookingMessage, setBookingMessage] = useState<string>(""); // ändra till API-anrop 
  const [bookingError, setBookingError] = useState<boolean>(false);
  const [reservationDates, setReservationDates] = useState<ReservationDate[]>(
    () =>
      sampleReservationDates.map((reservationDate) => ({
        ...reservationDate,
        date: new Date(reservationDate.date),
        timings: reservationDate.timings
          ? [...reservationDate.timings]
          : undefined,
      })),
  );

  //hantera error-meddelande 
  const currentReservation = useMemo(
    () =>
      reservationDates.find(
        (reservationDate) =>
          selectedDate &&
          normalizeDate(reservationDate.date).getTime() ===
            normalizeDate(selectedDate).getTime(),
      ),
    [reservationDates, selectedDate],
  );

  const timingsForSelectedDate = currentReservation?.timings?.length
    ? currentReservation.timings
    : DEFAULT_MOCK_TIMINGS;

  const availableSlotsForSelectedDate = selectedDate
    ? (currentReservation?.numSlots ?? DEFAULT_MOCK_SLOTS)
    : null;

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setSelectedTiming("");
    setBookingMessage("");
    setBookingError(false);
  };

  // måste ändra handleBooking() och setReservationDates med ett API-anrom. 
  // handleBooking är en lokal state 
  const handleBooking = () => {
    const parsedPartySize = Number(partySize);

    if (
      !name.trim() ||
      !selectedDate ||
      !selectedTiming ||
      !Number.isFinite(parsedPartySize) ||
      parsedPartySize < 1
    ) {
      setBookingError(true);
      setBookingMessage(
        "Fyll i namn, antal personer, datum och tid innan du bokar.",
      );
      return;
    }

    const selectedDateNormalized = normalizeDate(selectedDate);
    const availableSlots = currentReservation?.numSlots ?? DEFAULT_MOCK_SLOTS;

    if (parsedPartySize > availableSlots) {
      setBookingError(true);
      setBookingMessage(
        `Det finns bara ${availableSlots} platser kvar detta datum.`,
      );
      return;
    }

    const remainingSlots = availableSlots - parsedPartySize;

    setReservationDates((previousReservations) => {
      const existingIndex = previousReservations.findIndex(
        (reservationDate) =>
          normalizeDate(reservationDate.date).getTime() ===
          selectedDateNormalized.getTime(),
      );

      if (existingIndex === -1) {
        return [
          ...previousReservations,
          {
            date: new Date(selectedDateNormalized),
            numSlots: remainingSlots,
            timings: [...timingsForSelectedDate],
          },
        ];
      }

      return previousReservations.map((reservationDate, index) =>
        index === existingIndex
          ? { ...reservationDate, numSlots: remainingSlots }
          : reservationDate,
      );
    });

    setBookingError(false);
    setBookingMessage(
      `Bokning slutförd för ${name} (${parsedPartySize} pers) ${selectedDate.toLocaleDateString("sv-SE")} kl ${selectedTiming}. Kvarvarande platser: ${remainingSlots}.`,
    );
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-6">
      <form className="mx-auto mb-6 w-full max-w-md space-y-4 justify-center items-center">
        <div className="space-y-1">
          <h1 className="text-center">
            Välommen! Fyll i med ditt namn och hur stort sällskapet blir
          </h1>
          <br />
          <label
            htmlFor="reservation-name"
            className="block text-sm font-medium"
          ></label>
          <input
            id="reservation-name"
            name="reservation-name"
            type="text"
            className="w-full rounded-md border px-3 py-2"
            placeholder="Skriv namn"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="party-size"
            className="block text-sm font-medium"
          ></label>
          <input
            id="party-size"
            name="party-size"
            type="number"
            min={1}
            className="w-full rounded-md border px-3 py-2"
            placeholder="Antal personer"
            value={partySize}
            onChange={(event) => setPartySize(event.target.value)}
          />
        </div>
      </form>

      <div className="mx-auto w-full max-w-md space-y-4">
        <div className="flex justify-center">
          <DatePicker
            selected={selectedDate}
            onChange={handleDateChange}
            inline
            locale="sv"
            dateFormat="yyyy-MM-dd"
            calendarStartDay={1}
            renderCustomHeader={({ date, changeMonth, changeYear }) => (
              <div className="mb-2 flex items-center justify-between gap-2 px-2">
                <button
                  type="button"
                  onClick={() => {
                    const prevDate = new Date(
                      date.getFullYear(),
                      date.getMonth() - 1,
                      1,
                    );
                    changeYear(prevDate.getFullYear());
                    changeMonth(prevDate.getMonth());
                  }}
                  className="rounded-md border px-2 py-1 text-sm"
                  aria-label="Föregående månad"
                >
                  ←
                </button>
                <span className="text-sm font-medium capitalize">
                  {date.toLocaleDateString("sv-SE", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextDate = new Date(
                      date.getFullYear(),
                      date.getMonth() + 1,
                      1,
                    );
                    changeYear(nextDate.getFullYear());
                    changeMonth(nextDate.getMonth());
                  }}
                  className="rounded-md border px-2 py-1 text-sm"
                  aria-label="Nästa månad"
                >
                  →
                </button>
              </div>
            )}
          />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Valt datum</p>
          <p className="rounded-md border px-3 py-2 text-sm">
            {selectedDate
              ? selectedDate.toLocaleDateString("sv-SE")
              : "Inget datum valt"}
          </p>
          <p className="rounded-md border px-3 py-2 text-sm">
            {availableSlotsForSelectedDate !== null
              ? `Lediga platser: ${availableSlotsForSelectedDate}`
              : "Lediga platser: -"}
          </p>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="reservation-time"
            className="block text-sm font-medium"
          >
            Tid
          </label>
          <select
            id="reservation-time"
            name="reservation-time"
            className="w-full rounded-md border px-3 py-2"
            disabled={!selectedDate}
            value={selectedTiming}
            onChange={(event) => setSelectedTiming(event.target.value)}
          >
            <option value="">
              {selectedDate ? "Välj tid" : "Välj först ett datum"}
            </option>
            {timingsForSelectedDate.map((timing) => (
              <option key={timing} value={timing}>
                {timing}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleBooking}
          className="w-full rounded-md border px-4 py-2 text-sm font-medium"
        >
          Boka
        </button>

        {bookingMessage ? (
          <p
            className={`rounded-md border px-3 py-2 text-sm ${bookingError ? "text-red-700" : "text-green-700"}`}
          >
            {bookingMessage}
          </p>
        ) : null}

        <p className="text-sm text-slate-600">
          Kalendern visas med svensk locale.
        </p>
      </div>
    </section>
  );
};

export default BookingForm;
