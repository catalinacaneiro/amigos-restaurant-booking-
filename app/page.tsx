"use client";
import { Header } from "./components/Header";
import { LandingPage } from "./components/LandingPage";
import { Footer } from "./components/Footer";

import Booking from "./booking/page";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-white">
      <main className="flex flex-2 w-full max-w-3xl flex-col bg-white dark:bg-white">
        <Header />
        <LandingPage />
      </main>
      <Footer />
    </div>
  );
}
