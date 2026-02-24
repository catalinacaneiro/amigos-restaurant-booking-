//mock-data:
type Booking = {
  id: string;
  restaurantId: string;
  date: string;
  time: string;
  numberOfGuests: number;
  customerId: string;
};
const mockBookings: Booking[] = [
  {
    id: "623b85d54396b96c57bde7c3",
    restaurantId: "623b85d54396b96c57bde7c3",
    date: "2022-01-01",
    time: "18:00",
    numberOfGuests: 4,
    customerId: "623b85d54396b96c57bde7c3",
  },
  {
    id: "623b85d54396b96c57bde7c4",
    restaurantId: "623b85d54396b96c57bde7c3",
    date: "2022-01-01",
    time: "18:00",
    numberOfGuests: 6,
    customerId: "623b85d54396b96c57bde7c3",
  },
  {
    id: "623b85d54396b96c57bde7c5",
    restaurantId: "623b85d54396b96c57bde7c3",
    date: "2022-01-01",
    time: "18:00",
    numberOfGuests: 2,
    customerId: "623b85d54396b96c57bde7c3",
  },
];

type BookingListProps = {
  isLoggedIn: boolean;
  setisLoggedIn: (value: boolean) => void;
};
export const BookingList = (props: BookingListProps) => {
  return (
    <>
      <button
        onClick={() => {
          props.setisLoggedIn(false);
        }}
        className="bg-amber-600 rounded-2xl"
      >
        Logga ut admin
      </button>
      <div>
        {mockBookings.map((b) => (
          <div
            key={b.id}
            className="flex flex-col w-1/4 gap-1 p-5 border-2 m-2 border-amber-600"
          >
            <ul>
              <li>Booking ID: {b.id}</li>
              <li>Customer ID: {b.customerId}</li>
              <li>Date: {b.date}</li>
              <li>Time: {b.time}</li>
              <li>Number of Guests: {b.numberOfGuests}</li>
            </ul>
            <button className="bg-amber-600 rounded-2xl">Cancel booking</button>
          </div>
        ))}
      </div>
    </>
  );
};
