"use client"

import { LandingPage } from "./LandingPage"
import { Footer } from "./Footer"

export const Header = () => {
  const imageUrl = "https://images.unsplash.com/photo-1650926978013-85c236b90e22?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  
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
      
      <div className="w-screen relative bg-center bg-fixed bg-cover h-[695px] text-white shadow-md absolute inset-0 flex items-center justify-center pt-100" style={{backgroundImage: `url(${imageUrl})`}}>
        <p className="text-white text-center text-lg max-w-2xl bg-black/35">
                   Den mexikanska restaurangen erbjuder en färgstark och smakrik upplevelse. 
                   Maten är kryddig och välbalanserad med färska ingredienser. 
                   Atmosfären är livlig och färgglad inredning som ger en känsla av att vara i Mexiko. 
                   Personalen är vänlig och servicen är snabb, vilket gör restaurangen till ett perfekt ställe för både familjer och vänner. 
                </p>
                </div>
    </header>
    )
}

