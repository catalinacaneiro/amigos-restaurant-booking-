"use client";

import { useEffect, useRef, useState } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { sv } from "date-fns/locale";
import { RESTAURANT_ID } from "../services/apiService";
import { BookingRequest } from "../models/BookingRequest";
import { useBooking } from "../contexts/BookingContext";
import TablesLogic from "../services/totalTablesService";

registerLocale("sv", sv);

export const BookingForm = () => {
  const { state, createBookingHandler } = useBooking(); // createBookingHandler ist för dispatch, funkade ej med dispatch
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
  const formRef = useRef<HTMLFormElement | null>(null);
  const messageRef = useRef<HTMLDivElement | null>(null);
  const hasMessage = Boolean(bookingMessage);

  const AVAILABLE_TIMES = ["18:00", "21:00"]; // ändrat från 20 till 21

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setSelectedTiming("");
    setBookingMessage("");
    setBookingError(false);
  };

  useEffect(() => {
    if (selectedDate && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedDate]);

  useEffect(() => {
    if (bookingMessage && messageRef.current) {
      messageRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [bookingMessage]);

  const handleBooking = async () => {
    const parsedPartySize = Number(partySize);

    //validering av bokningen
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
      setBookingMessage("Vänligen fyll i alla fält.");
      return;
    }

    const formattedDate = selectedDate.toISOString().split("T")[0];

    const bookingRequest: BookingRequest = {
      restaurantId: RESTAURANT_ID,
      date: formattedDate,
      time: selectedTiming,
      numberOfGuests: parsedPartySize,
      customer: {
        name,
        lastname,
        email,
        phone,
      },
    };

    try {
      setIsLoading(true);
      setBookingError(false);
      setBookingMessage("");

      //kollar om det finns lediga bord
      const canBookTable = TablesLogic(
        state.bookings,
        formattedDate,
        parsedPartySize,
        selectedTiming,
      );

      if (!canBookTable) {
        setBookingError(true);
        setBookingMessage(
          "Tyvärr finns det inte lediga bord, vänligen välj en annan tid eller dag.",
        );
        return;
      }

      await createBookingHandler(bookingRequest);

      setBookingMessage(
        `Bokning slutförd för ${parsedPartySize} pers ${formattedDate} kl ${selectedTiming}. ` +
          "Kika i din mail för bekräftelse. Vid avbokning, maila oss och ange bokningsnummer du får i samband med din bokning.",
      );
      setBookingError(false);

      //nollställer form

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
    <section className="w-full min-h-full bg-orange-800 px-4 py-6 text-amber-100 sm:px-6 sm:py-8 lg:px-8 *:">
      <div
        style={{ fontFamily: "var(--font-oswald-sans)" }}
        className="mx-auto w-full max-w-md space-y-4"
      >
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
        <form
          ref={formRef}
          className="mx-auto mt-8 mb-6 w-full max-w-md space-y-4 transition-all duration-300 ease-out opacity-100 translate-y-0"
        >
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
        </form>
      )}

      <div
        ref={messageRef}
        className={`mx-auto mt-4 w-full max-w-md overflow-hidden transition-[max-height,transform] duration-300 ease-out ${
          hasMessage ? "max-h-40 translate-y-0" : "max-h-0 -translate-y-2"
        }`}
        aria-live="polite"
      >
        {hasMessage ? (
          <p
            className={`rounded-md border px-3 py-2 text-sm ${bookingError ? "text-red-700" : "text-green-700"}`}
          >
            {bookingMessage}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default BookingForm;
