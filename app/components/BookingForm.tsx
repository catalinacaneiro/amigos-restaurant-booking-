"use client";

import { useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { sv } from "date-fns/locale";
import { createBooking, RESTAURANT_ID } from "../services/apiService";
import { BookingRequest } from "../models/BookingRequest";

registerLocale("sv", sv);

export const BookingForm = () => {
  const [name, setName] = useState<string>("");
  const [lastname, setLastname] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [partySize, setPartySize] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTiming, setSelectedTiming] = useState<string>("");
  const [bookingMessage, setBookingMessage] = useState<string>("");
  const [bookingError, setBookingError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const AVAILABLE_TIMES = ["18:00", "20:00"];

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setSelectedTiming("");
    setBookingMessage("");
    setBookingError(false);
  };

  const handleBooking = async () => {
    const parsedPartySize = Number(partySize);

    if (
      !name.trim() ||
      !lastname.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !selectedDate ||
      !selectedTiming ||
      !Number.isFinite(parsedPartySize) ||
      parsedPartySize < 1
    ) {
      setBookingError(true);
      setBookingMessage(
        "Fyll i namn, efternamn, email, telefon, antal personer, datum och tid innan du bokar.",
      );
      return;
    }

    const formattedDate = selectedDate.toISOString().split("T")[0];

    const bookingRequest: BookingRequest = {
      restaurantId: RESTAURANT_ID,
      date: formattedDate,
      time: selectedTiming,
      numberOfGuests: parsedPartySize,
      customer: {
        name: name,
        lastname: lastname,
        email: email,
        phone: phone,
      },
    };

    try {
      setIsLoading(true);
      setBookingError(false);
      setBookingMessage("");

      const booking = await createBooking(bookingRequest);

      setBookingMessage(
        `Bokning slutförd för ${booking.numberOfGuests} pers ${booking.date} kl ${booking.time}.`,
      );
      setBookingError(false);

      setName("");
      setLastname("");
      setEmail("");
      setPhone("");
      setPartySize("");
      setSelectedDate(null);
      setSelectedTiming("");
    } catch (error) {
      setBookingError(true);
      setBookingMessage(
        error instanceof Error
          ? `Bokningsfel: ${error.message}`
          : "Något gick fel vid bokningen. Försök igen.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-6">
      {/* KALENDERN - FÖRST */}
      <div className="mx-auto w-full max-w-md space-y-4">
        <h1 className="text-center mb-4">Välj ett datum för din bokning</h1>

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
        </div>
      </div>

     
      {selectedDate && (
        <form className="mx-auto mt-8 mb-6 w-full max-w-md space-y-4">
          <h2 className="text-center font-semibold">Fyll i dina uppgifter</h2>

          <div className="space-y-1">
            <input
              id="reservation-name"
              name="reservation-name"
              type="text"
              className="w-full rounded-md border px-3 py-2"
              placeholder="Förnamn"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>

          <div className="space-y-1">
            <input
              id="reservation-lastname"
              name="reservation-lastname"
              type="text"
              className="w-full rounded-md border px-3 py-2"
              placeholder="Efternamn"
              value={lastname}
              onChange={(event) => setLastname(event.target.value)}
            />
          </div>

          <div className="space-y-1">
            <input
              id="reservation-email"
              name="reservation-email"
              type="email"
              className="w-full rounded-md border px-3 py-2"
              placeholder="E-post"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="space-y-1">
            <input
              id="reservation-phone"
              name="reservation-phone"
              type="tel"
              className="w-full rounded-md border px-3 py-2"
              placeholder="Telefonnummer"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>

          <div className="space-y-1">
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
              value={selectedTiming}
              onChange={(event) => setSelectedTiming(event.target.value)}
            >
              <option value="">Välj tid</option>
              {AVAILABLE_TIMES.map((timing) => (
                <option key={timing} value={timing}>
                  {timing}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleBooking}
            disabled={isLoading}
            className="w-full rounded-md border px-4 py-2 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Bokar..." : "Boka"}
          </button>

          {bookingMessage ? (
            <p
              className={`rounded-md border px-3 py-2 text-sm ${bookingError ? "text-red-700" : "text-green-700"}`}
            >
              {bookingMessage}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
};

export default BookingForm;
