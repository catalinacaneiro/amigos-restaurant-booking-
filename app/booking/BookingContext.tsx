"use client"; 


export type BookingStatet = {
    name: string; 
    lastname: string; 
    email: string; 
    phone: string; 
    partySize: string; 
    selectedDate: Date | null; 
    selctedTiming: string; 
    bookingMessage: string; 
    bookingError: boolean; 
    isLoading: boolean; 

}; 

export type BookingAction = 

  | { type: "SET_NAME"; payload: string }
  | { type: "SET_EMAIL"; payload: string }
  | { type: "SET_DATE"; payload: Date | null }
  | { type: "SUBMIT_BOOKING_START" }
  | { type: "SUBMIT_BOOKING_SUCCESS"; payload: string }
  | { type: "SUBMIT_BOOKING_ERROR"; payload: string }
  | { type: "RESET_FORM" };


const bookningReducer = (state: BookingStatet, action: BookingAction) => {
    switch (action.type) {
        case "SET_NAME":
             return { ...state, name: action.payload };
        case "SET_DATE":
             return { ...state, selectedDate: action.payload, selectedTiming: "" };
        case "SUBMIT_BOOKING_START":
             return { ...state, isLoading: true };
        case "SUBMIT_BOOKING_SUCCESS":
             return { ...state, isLoading: false, bookingMessage: action.payload, bookingError: false };
        case "RESET_FORM":
             return { };
        default:
            return state;

    } 
}; 