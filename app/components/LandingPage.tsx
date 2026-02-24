"use client"

import { Footer } from "./Footer"

export const LandingPage = () => {

    return(
       
        <section className="w-screen flex items-center justify-center bg-white py-15">

        <button className="border-2 rounded-lg p-4 px-10 text-lg flex gap-2 shadow-md font-bold text-orange-800 transition-colors" 
                   style={{ backgroundColor: "#ffffffff" }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#ffcc8092")}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#ffffffff")}>
                    Boka bord
                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ODJiMmIiIHN0cm9rZS13aWR0aD0iMi43IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXV0ZW5zaWxzLWljb24gbHVjaWRlLXV0ZW5zaWxzIj48cGF0aCBkPSJNMyAydjdjMCAxLjEuOSAyIDIgMmg0YTIgMiAwIDAgMCAyLTJWMiIvPjxwYXRoIGQ9Ik03IDJ2MjAiLz48cGF0aCBkPSJNMjEgMTVWMmE1IDUgMCAwIDAtNSA1djZjMCAxLjEuOSAyIDIgMmgzWm0wIDB2NyIvPjwvc3ZnPg=="
                    alt="utensils"
                    className="w-5"
                    />
                    </button>

        </section>
    
    )
}