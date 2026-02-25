"use client"

import { LandingPage } from "./LandingPage"
import { Footer } from "./Footer"

export const Header = () => {
    return (
         <header className="w-screen bg-orange-800 text-white shadow-md">
      <div className="py-5 px-10 flex justify-between items-center relative z-20">
        <h1 className="text-3xl font-bold">The Amazing Resturant</h1>

        <nav className="space-x-5 text-xl font-semibold">
          <a href="/"
          className="hover:text-orange-200 transition">
            Hem
          </a>
          <a href="/booking"
          className="hover:text-orange-200 transition">
            Boka
          </a>
        </nav>
      </div>
    
    </header>
    )
}

