"use client";

import Link from "next/link";

export const LandingPage = () => {
  const imageUrl =
    "https://images.unsplash.com/photo-1650926978013-85c236b90e22?q=80&w=1400&auto=format&fit=crop";

  return (
    <section
      className="w-full min-h-screen bg-center bg-cover bg-no-repeat flex items-center justify-center px-4"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className="flex max-w-2xl flex-col items-center gap-8 text-center">
        <div
          style={{ fontFamily: "var(--font-oswald-sans)" }}
          className="bg-black/45 text-white p-6 md:p-8 rounded-2xl shadow-xl"
        >
          <p className="text-base md:text-xl leading-relaxed">
            Den mexikanska restaurangen erbjuder en färgstark och smakrik
            upplevelse. Maten är kryddig och välbalanserad med färska
            ingredienser. Atmosfären är livlig och färgglad inredning som ger en
            känsla av att vara i Mexiko. Personalen är vänlig och servicen är
            snabb, vilket gör restaurangen till ett perfekt ställe för både
            familjer och vänner.
          </p>
        </div>

        <Link
          href="/booking"
          className="flex items-center gap-3 rounded-xl bg-white px-6 py-3 text-lg font-bold text-orange-800 shadow-lg transition hover:bg-orange-200"
          style={{ fontFamily: "var(--font-oswald-sans)" }}
        >
          Boka bord
          <img
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ODJiMmIiIHN0cm9rZS13aWR0aD0iMi43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXV0ZW5zaWxzLWljb24gbHVjaWRlLXV0ZW5zaWxzIj48cGF0aCBkPSJNMyAydjdjMCAxLjEuOSAyIDIgMmg0YTIgMiAwIDAgMCAyLTJWMiIvPjxwYXRoIGQ9Ik03IDJ2MjAiLz48cGF0aCBkPSJNMjEgMTVWMmE1IDUgMCAwIDAtNSA1djZjMCAxLjEuOSAyIDIgMmgzWm0wIDB2NyIvPjwvc3ZnPg=="
            alt="utensils"
            className="w-5"
          />
        </Link>
      </div>
    </section>
  );
};
