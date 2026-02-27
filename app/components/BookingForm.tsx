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
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [bookingMessage, setBookingMessage] = useState<string>("");
  const [bookingError, setBookingError] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState({
    name: false,
    lastname: false,
    email: false,
    phone: false,
    partySize: false,
    selectedTiming: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const messageRef = useRef<HTMLDivElement | null>(null);
  const hasMessage = Boolean(bookingMessage);

  const AVAILABLE_TIMES = ["18:00", "21:00"]; // ändrat från 20 till 21

  const formatLocalDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setBookingSuccess(false);
    setSelectedTiming("");
    setBookingMessage("");
    setBookingError(false);
    setValidationErrors((prev) => ({ ...prev, selectedTiming: false }));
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

    const nextValidationErrors = {
      name: !name.trim(),
      lastname: !lastname.trim(),
      email: !email.trim(),
      phone: !phone.trim(),
      partySize: !Number.isFinite(parsedPartySize) || parsedPartySize < 1,
      selectedTiming: !selectedTiming,
    };

    const hasValidationErrors =
      Object.values(nextValidationErrors).some(Boolean);

    //validering av bokningen
    if (!selectedDate || hasValidationErrors) {
      setValidationErrors(nextValidationErrors);
      setBookingSuccess(false);
      setBookingError(true);
      setBookingMessage("Vänligen fyll i alla fält.");
      return;
    }

    setValidationErrors({
      name: false,
      lastname: false,
      email: false,
      phone: false,
      partySize: false,
      selectedTiming: false,
    });

    const formattedDate = formatLocalDate(selectedDate);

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
          "Kontrollera din e-post för bekräftelse.Vid avbokning, mejla eller ring till oss och ange bokningsnumret som du fick i samband med din bokning",
      );
      setBookingSuccess(true);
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
      setBookingSuccess(false);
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
    <section className="flex-1 w-full bg-orange-800 px-4 py-6 text-amber-100 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <h1
          style={{ fontFamily: "var(--font-galindo-font)" }}
          className="mb-10 flex flex-col items-center justify-center gap-2 text-center text-2xl"
        >
          Välj ett datum för din bokning
          <img
            src="/mexican-3-svgrepo-com.svg"
            alt="Mexikansk logga"
            className="h-7 w-7 animate-bounce mt-5"
          />
        </h1>

        {!bookingSuccess && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            <div
              className={`mx-auto w-full max-w-md space-y-4 transition-all duration-500 ease-in-out ${
                selectedDate
                  ? "lg:col-span-1 lg:justify-self-start lg:-translate-x-2"
                  : "lg:col-span-2 lg:justify-self-center lg:translate-x-0"
              }`}
            >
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
                        className="rounded-md border px-2 py-1 text-sm transition-all duration-200 ease-in-out hover:bg-amber-100/20 hover:scale-105 active:scale-95"
                        aria-label="Föregående månad"
                      >
                        ←
                      </button>
                      <span className="text-sm font-medium capitalize transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110">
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
                        className="rounded-md border px-2 py-1 text-sm transition-all duration-200 ease-in-out hover:bg-amber-100/20 hover:scale-105 active:scale-95"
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
              <div className="booking-form-enter mx-auto w-full max-w-md translate-y-0 opacity-100 transition-all duration-500 ease-out lg:translate-x-0">
                <form ref={formRef} className="w-full space-y-4">
                  <h2 className="text-center font-semibold">
                    Fyll i dina uppgifter
                  </h2>

                  <div className="space-y-1">
                    <input
                      id="reservation-name"
                      name="reservation-name"
                      type="text"
                      className={`w-full rounded-md border px-3 py-2 transition-colors ${
                        validationErrors.name
                          ? "border-red-400 text-red-200 placeholder-red-200"
                          : ""
                      }`}
                      placeholder="Förnamn"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (validationErrors.name) {
                          setValidationErrors((prev) => ({
                            ...prev,
                            name: false,
                          }));
                        }
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <input
                      id="reservation-lastname"
                      name="reservation-lastname"
                      type="text"
                      className={`w-full rounded-md border px-3 py-2 transition-colors ${
                        validationErrors.lastname
                          ? "border-red-400 text-red-200 placeholder-red-200"
                          : ""
                      }`}
                      placeholder="Efternamn"
                      value={lastname}
                      onChange={(event) => {
                        setLastname(event.target.value);
                        if (validationErrors.lastname) {
                          setValidationErrors((prev) => ({
                            ...prev,
                            lastname: false,
                          }));
                        }
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <input
                      id="reservation-email"
                      name="reservation-email"
                      type="email"
                      className={`w-full rounded-md border px-3 py-2 transition-colors ${
                        validationErrors.email
                          ? "border-red-400 text-red-200 placeholder-red-200"
                          : ""
                      }`}
                      placeholder="E-post"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (validationErrors.email) {
                          setValidationErrors((prev) => ({
                            ...prev,
                            email: false,
                          }));
                        }
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <input
                      id="reservation-phone"
                      name="reservation-phone"
                      type="tel"
                      className={`w-full rounded-md border px-3 py-2 transition-colors ${
                        validationErrors.phone
                          ? "border-red-400 text-red-200 placeholder-red-200"
                          : ""
                      }`}
                      placeholder="Telefonnummer"
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        if (validationErrors.phone) {
                          setValidationErrors((prev) => ({
                            ...prev,
                            phone: false,
                          }));
                        }
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <input
                      id="party-size"
                      name="party-size"
                      type="number"
                      min={1}
                      className={`w-full rounded-md border px-3 py-2 transition-colors ${
                        validationErrors.partySize
                          ? "border-red-400 text-red-200 placeholder-red-200"
                          : ""
                      }`}
                      placeholder="Antal personer"
                      value={partySize}
                      onChange={(event) => {
                        setPartySize(event.target.value);
                        if (validationErrors.partySize) {
                          setValidationErrors((prev) => ({
                            ...prev,
                            partySize: false,
                          }));
                        }
                      }}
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
                      className={`w-full rounded-md border px-3 py-2 transition-colors ${
                        validationErrors.selectedTiming
                          ? "border-red-400 text-red-200"
                          : ""
                      }`}
                      value={selectedTiming}
                      onChange={(event) => {
                        setSelectedTiming(event.target.value);
                        if (validationErrors.selectedTiming) {
                          setValidationErrors((prev) => ({
                            ...prev,
                            selectedTiming: false,
                          }));
                        }
                      }}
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
              </div>
            )}
          </div>
        )}

        <div
          ref={messageRef}
          className={`mx-auto mt-4 w-full max-w-3xl overflow-hidden transition-[max-height,transform,opacity] duration-400 ease-out ${
            hasMessage
              ? "max-h-56 translate-y-0 opacity-100"
              : "max-h-0 -translate-y-2 opacity-0"
          }`}
          aria-live="polite"
        >
          {hasMessage ? (
            <p
              style={
                !bookingError
                  ? { fontFamily: "var(--font-oswald-sans)" }
                  : undefined
              }
              className={`rounded-md border px-5 py-4 text-base leading-relaxed ${
                bookingError
                  ? "border-red-400 bg-red-950/20 text-red-200"
                  : "border-amber-200 bg-amber-100/10 text-amber-100"
              }`}
            >
              {bookingMessage}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
