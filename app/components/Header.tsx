"use client";

import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  return (
    <header className="w-full bg-orange-800 text-white shadow-md">
      <div
        style={{ fontFamily: "var(--font-oswald-sans)" }}
        className="py-6 px-8 flex justify-start items-center relative z-20"
      >
        <h1
          style={{ fontFamily: "var(--font-galindo-font)" }}
          className="flex items-center gap-2 text-left text-5xl font-bold text-amber-100"
        >
          Taqueria
          <Image
            src="/mexican-3-svgrepo-com.svg"
            alt="Mexikansk logga"
            width={28}
            height={28}
            priority
            className="h-7 w-7 animate-bounce mt-5"
          />
        </h1>

        <nav className="absolute right-10 flex items-center gap-8 text-xl font-semibold">
          <Link
            href="/"
            className="hover:text-orange-200 transition justify-between text-amber-100 transition text-amber-100 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 hover:animate-bounce"
          >
            Hem
          </Link>
          <Link
            href="/booking"
            className="hover:text-orange-200 transition text-amber-100 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 hover:animate-bounce "
          >
            Boka
          </Link>
        </nav>
      </div>
    </header>
  );
};
