import { ReservationDate } from "gott-calendar-ui/dist/types/stories/SimpleReservationCalendar";


// datatyper för forms 
interface FormData {
    name: string; 
    labelName: string; 
    placeholder: string; 
};



// Sample data från UI calendar reservationDate 
export const sampleReservationDates: ReservationDate[] = [
    {
        date: new Date(2026, 2, 1), 
        numSlots: 2, 
        timings: ["18:00", "20:00"],
    }, 
    {
        date: new Date(2026, 2, 15), 
        numSlots: 2, 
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