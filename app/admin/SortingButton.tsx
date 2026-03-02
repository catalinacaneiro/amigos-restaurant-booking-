"use client";

import { ChangeEvent, useState } from "react";
import { useBooking } from "../contexts/BookingContext";
import { Booking } from "../models/Booking";

type BookingListProps = {
  sendSortedList: (list: Booking[]) => void;
};

export const SortingButton = (props: BookingListProps) => {
  const { state } = useBooking();

  const [list, setList] = useState<Booking[]>(state.bookings);
  const [query, setQuery] = useState<string>("");
  const [sort, setSort] = useState<string>("_id");
  const [sortBy, setSortBy] = useState<string>("asc");
  const [result, setResult] = useState<Booking[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const filtered = state.bookings.filter((booking) => {
      if (e.target.value === "") return true;

      return booking._id.toLowerCase().includes(e.target.value.toLowerCase());
    });

    const sorted = sortFunction(filtered, sortBy, sort);

    setQuery(e.target.value);
    setResult(filtered);
    setList(sorted);

    props.sendSortedList(sorted);
  };

  const sortFunction = (bookings: Booking[], sortBy: string, sort: string) => {
    if (sortBy === "") return bookings;
    const copy = [...bookings];
    copy.sort((a, b) => {
      const av: any = (a as any)[sort];
      const bv: any = (b as any)[sort];
      if (av === bv) return 0;
      if (sortBy === "asc") return av < bv ? -1 : 1;
      return av < bv ? 1 : -1;
    });
    return copy;
  };

  const changeSort = (newSort: string) => {
    setSort(newSort);

    const baseList = result.length === 0 ? state.bookings : result;

    const sorted = sortFunction(baseList, sortBy, newSort);

    setList(sorted);
    props.sendSortedList(sorted);
  };

  const changeSortBy = (newSortBy: string) => {
    setSortBy(newSortBy);

    const baseList = result.length === 0 ? state.bookings : result;

    const sorted = sortFunction(baseList, newSortBy, sort);

    setList(sorted);
    props.sendSortedList(sorted);
  };

  return (
    <>
      <div className="flex flex-wrap p-3 gap-3">
        <div>
          <span>Search: </span>
          <input
            className="bg-white rounded-2xl text-black placeholder-neutral-200 pl-2 border-2 border-amber-600"
            type="search"
            placeholder="Search"
            onChange={handleChange}
          />
        </div>

        <div>
          <span>Sort by: </span>
          <select
            className="bg-white rounded-2xl text-black pl-2 border-2 border-amber-600 p-0.5"
            onChange={(e) => changeSort(e.target.value)}
          >
            <option value="_id">Booking ID</option>
            <option value="date">Date</option>
            <option value="numberOfGuests">Number of Guests</option>
          </select>
        </div>

        <div>
          <span>Order: </span>
          <select
            className="bg-white rounded-2xl text-black pl-2 border-2 border-amber-600 p-0.5"
            onChange={(e) => changeSortBy(e.target.value)}
          >
            <option value="">None</option>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      {/*      <div>
        {list.length > 0
          ? list.map((booking) => (
              <div key={booking._id}>
                <p>{booking._id}</p>
                <p>{booking.date}</p>
                <p>{booking.numberOfGuests}</p>
              </div>
            ))
          : null}
      </div> */}
    </>
  );
};
