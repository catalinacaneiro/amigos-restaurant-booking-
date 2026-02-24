"use client";

import { useMemo, useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { sv } from "date-fns/locale";
import { sampleReservationDates } from "../models/SampleDataCalendar";

registerLocale("sv", sv);

const normalizeDate = (date: Date): Date => {
  const normalizedDate = new Date(date);
  normalizedDate.setHours(0, 0, 0, 0);
  return normalizedDate;
};

const startOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

const getAdjacentMonth = (date: Date, monthDelta: number): Date =>
  new Date(date.getFullYear(), date.getMonth() + monthDelta, 1);

export const validateDate = (date: Date): boolean => {
  const today = normalizeDate(new Date());
  const selectedDate = normalizeDate(date);

  return (
    selectedDate >= today &&
    selectedDate <=
      normalizeDate(
        new Date(today.getFullYear(), today.getMonth() + 3, today.getDate()),
      )
  );
};

export const BookingForm = () => {
  const minBookingDate = normalizeDate(new Date());
  const maxBookingDate = normalizeDate(
    new Date(
      new Date().getFullYear(),
      new Date().getMonth() + 3,
      new Date().getDate(),
    ),
  );

  const [name, setName] = useState<string>("");
  const [partySize, setPartySize] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTiming, setSelectedTiming] = useState<string>("");
  const [bookingMessage, setBookingMessage] = useState<string>("");
  const [bookingError, setBookingError] = useState<boolean>(false);

  const availableDates = useMemo(
    () =>
      sampleReservationDates.map((reservationDate) =>
        normalizeDate(reservationDate.date),
      ),
    [],
  );

  const currentReservation = useMemo(
    () =>
      sampleReservationDates.find(
        (reservationDate) =>
          selectedDate &&
          normalizeDate(reservationDate.date).getTime() ===
            normalizeDate(selectedDate).getTime(),
      ),
    [selectedDate],
  );

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setSelectedTiming("");
    setBookingMessage("");
    setBookingError(false);
  };

  const handleBooking = () => {
    if (!name.trim() || !partySize || !selectedDate || !selectedTiming) {
      setBookingError(true);
      setBookingMessage(
        "Fyll i namn, antal personer, datum och tid innan du bokar.",
      );
      return;
    }

    setBookingError(false);
    setBookingMessage(
      `Bokning slutförd för ${name} (${partySize} pers) ${selectedDate.toLocaleDateString("sv-SE")} kl ${selectedTiming}.`,
    );
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-6">
      <form className="mx-auto mb-6 w-full max-w-md space-y-4">
        <div className="space-y-1">
          <h1 className="">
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
        <DatePicker
          selected={selectedDate}
          onChange={handleDateChange}
          inline
          locale="sv"
          dateFormat="yyyy-MM-dd"
          minDate={minBookingDate}
          maxDate={maxBookingDate}
          includeDates={availableDates}
          filterDate={validateDate}
          calendarStartDay={1}
          renderCustomHeader={({ date, changeMonth, changeYear }) => (
            <div className="mb-2 flex items-center justify-between gap-2 px-2">
              {(() => {
                const currentMonth = startOfMonth(date);
                const minMonth = startOfMonth(minBookingDate);
                const maxMonth = startOfMonth(maxBookingDate);
                const prevMonthDate = getAdjacentMonth(currentMonth, -1);
                const nextMonthDate = getAdjacentMonth(currentMonth, 1);
                const prevDisabled = prevMonthDate < minMonth;
                const nextDisabled = nextMonthDate > maxMonth;

                return (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (prevDisabled) {
                          return;
                        }

                        changeYear(prevMonthDate.getFullYear());
                        changeMonth(prevMonthDate.getMonth());
                      }}
                      disabled={prevDisabled}
                      className="rounded-md border px-2 py-1 text-sm disabled:opacity-40"
                    >
                      Föregående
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
                        if (nextDisabled) {
                          return;
                        }

                        changeYear(nextMonthDate.getFullYear());
                        changeMonth(nextMonthDate.getMonth());
                      }}
                      disabled={nextDisabled}
                      className="rounded-md border px-2 py-1 text-sm disabled:opacity-40"
                    >
                      Nästa
                    </button>
                  </>
                );
              })()}
            </div>
          )}
        />

        <div className="space-y-2">
          <p className="text-sm font-medium">Valt datum</p>
          <p className="rounded-md border px-3 py-2 text-sm">
            {selectedDate
              ? selectedDate.toLocaleDateString("sv-SE")
              : "Inget datum valt"}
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
            disabled={!currentReservation?.timings?.length}
            value={selectedTiming}
            onChange={(event) => setSelectedTiming(event.target.value)}
          >
            <option value="">
              {currentReservation?.timings?.length
                ? "Välj tid"
                : "Inga tider tillgängliga för valt datum"}
            </option>
            {currentReservation?.timings?.map((timing) => (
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
