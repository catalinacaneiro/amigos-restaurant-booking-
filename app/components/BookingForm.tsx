"use client";

import { SimpleReservationCalendar } from "gott-calendar-ui";
import { sampleReservationDates } from "../models/SampleDataCalendar";

export const validateDate = (date: Date): boolean => {
  const today = new Date();
  return (
    date >= today &&
    date <= new Date(today.getFullYear(), today.getMonth() + 3, today.getDate())
  );
};

export const BookingForm = () => {
  const handleDateSelect: (date: Date, timing?: string) => void = () => {};

  const handleError: (errorMessage: string) => void = () => {};

  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-6">
      <form className="mx-auto mb-6 w-full max-w-md space-y-4">
        <div className="space-y-1">
            <h1 className="">Välommen! Fyll i med ditt namn och hur stort sällskapet blir</h1>
            <br />
          <label
            htmlFor="reservation-name"
            className="block text-sm font-medium"
          >
             
          </label>
          <input
            id="reservation-name"
            name="reservation-name"
            type="text"
            className="w-full rounded-md border px-3 py-2"
            placeholder="Skriv namn"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="party-size" className="block text-sm font-medium">
        
          </label>
          <input
            id="party-size"
            name="party-size"
            type="number"
            min={1}
            className="w-full rounded-md border px-3 py-2"
            placeholder="Antal personer"
          />
        </div>
      </form>

      <div className="mx-auto w-full max-w-md origin-top scale-90">
        <SimpleReservationCalendar
          validateDateFunction={validateDate}
          onDateSelect={handleDateSelect}
          handleError={handleError}
          errorMessage="Datum är ej tillgänglig"
          darkMode={false}
          reservationDates={sampleReservationDates}
        />
      </div>
    </section>
  );
};

export default BookingForm;
