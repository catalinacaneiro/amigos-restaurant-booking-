export interface ReservationDate {
  date: Date;
  numSlots: number;
  timings?: string[];
}

export const DEFAULT_MOCK_SLOTS = 12;
export const DEFAULT_MOCK_TIMINGS = ["18:00", "20:00"];

const createDateFromToday = (dayOffset: number): Date => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + dayOffset);
  return date;
};

// datatyper för forms
interface FormData {
  name: string;
  labelName: string;
  placeholder: string;
}

// Sample data från UI calendar reservationDate
export const sampleReservationDates: ReservationDate[] = [
  {
    date: createDateFromToday(1),
    numSlots: 8,
    timings: ["18:00", "20:00"],
  },
  {
    date: createDateFromToday(3),
    numSlots: 6,
    timings: ["18:00", "20:00"],
  },
  {
    date: createDateFromToday(7),
    numSlots: 10,
    timings: ["18:00", "20:00"],
  },
  {
    date: createDateFromToday(14),
    numSlots: 4,
    timings: ["18:00", "20:00"],
  },
  {
    date: createDateFromToday(30),
    numSlots: 12,
    timings: ["18:00", "20:00"],
  },
];

export const sampleFormFields: FormData[] = [
  {
    name: "fullName",
    labelName: "Full name",
    placeholder: "Enter your full name",
  },
  {
    name: "email",
    labelName: "Email Address",
    placeholder: "Enter your email address",
  },
  {
    name: "organization",
    labelName: "Organization",
    placeholder: "Enter your organization name",
  },
];
