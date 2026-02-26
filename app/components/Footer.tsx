"use client";

export const Footer = () => {
  return (
    <footer className="mt-auto w-full bg-orange-800 text-white shadow-md">
      <div
        style={{ fontFamily: "var(--font-oswald-sans)" }}
        className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-3 px-4 py-6 text-center sm:px-6 md:flex-row md:gap-10 md:text-left"
      >
        <p>Gustavslundsvägen 151 D, 167 51 Bromma</p>

        <p className="flex items-center gap-2 text-white">
          <img
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMS4xMjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgY2xhc3M9Imx1Y2lkZSBsdWNpZGUtaW5zdGFncmFtLWljb24gbHVjaWRlLWluc3RhZ3JhbSI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiB4PSIyIiB5PSIyIiByeD0iNSIgcnk9IjUiLz48cGF0aCBkPSJNMTYgMTEuMzdBNCA0IDAgMSAxIDEyLjYzIDggNCA0IDAgMCAxIDE2IDExLjM3eiIvPjxsaW5lIHgxPSIxNy41IiB4Mj0iMTcuNTEiIHkxPSI2LjUiIHkyPSI2LjUiLz48L3N2Zz4="
            alt="Instagram"
            className="w-5 h-5"
          />
          madeup.amazingresturant
        </p>

        <a href="/admin" className="hover:text-orange-200 transition">
          Admin
        </a>
      </div>
    </footer>
  );
};
