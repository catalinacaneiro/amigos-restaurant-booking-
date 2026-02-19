"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const createRestaurant = async () => {
      try {
        const response = await fetch(
          "https://school-restaurant-api.azurewebsites.net/restaurant/create",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: "Amigos",
              address: {
                street: "Drottninggatan 1",
                zip: "12934",
                city: "Stockholm",
              },
            }),
          },
        );

        const data = await response.json();
        console.log("SUCCESS:", data);
      } catch (error) {
        console.error(error);
      }
    };
    createRestaurant();
  });
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start"></main>
    </div>
  );
}
