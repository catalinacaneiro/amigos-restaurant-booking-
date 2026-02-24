"use client"


import Link from "next/link";
import { Footer } from "./Footer"

export const LandingPage = () => {
const imageUrl = "https://images.unsplash.com/photo-1650926978013-85c236b90e22?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    return(
        
        <section className="w-screen bg-white flex flex-col items-center">
       <div className="w-full relative bg-center bg-fixed bg-cover h-[650px] text-white shadow-md flex items-center justify-center pt-100" style={{backgroundImage: `url(${imageUrl})`}}>
        <p className="text-white text-center text-lg max-w-2xl bg-black/35">
                   Den mexikanska restaurangen erbjuder en färgstark och smakrik upplevelse. 
                   Maten är kryddig och välbalanserad med färska ingredienser. 
                   Atmosfären är livlig och färgglad inredning som ger en känsla av att vara i Mexiko. 
                   Personalen är vänlig och servicen är snabb, vilket gör restaurangen till ett perfekt ställe för både familjer och vänner. 
                </p>
                </div>

        <Link href="/booking" className="mt-10 mb-10 border-2 rounded-lg p-4 text-lg flex items-center justify-center gap-2 shadow-md font-bold text-orange-800 transition-colors" 
                   style={{ backgroundColor: "#ffffffff" }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#ffcc8092")}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#ffffffff")}>
                    Boka bord
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ODJiMmIiIHN0cm9rZS13aWR0aD0iMi43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXV0ZW5zaWxzLWljb24gbHVjaWRlLXV0ZW5zaWxzIj48cGF0aCBkPSJNMyAydjdjMCAxLjEuOSAyIDIgMmg0YTIgMiAwIDAgMCAyLTJWMiIvPjxwYXRoIGQ9Ik03IDJ2MjAiLz48cGF0aCBkPSJNMjEgMTVWMmE1IDUgMCAwIDAtNSA1djZjMCAxLjEuOSAyIDIgMmgzWm0wIDB2NyIvPjwvc3ZnPg=="
                    alt="utensils"
                    className="w-5"
                    />
                    </Link>

        </section>
    
    )
}