import type { Metadata } from "next";
import { Galindo, Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BookingProvider } from "./contexts/BookingContext";

const galindoFont = Galindo({
  variable: "--font-galindo-font",
  subsets: ["latin"],
  weight: "400",
});

const oswalsSans = Oswald({
  variable: "--font-oswald-sans",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The awesome restaurant",
  description: "Created by students at Medieinstitutet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${oswalsSans.variable} ${galindoFont.variable} antialiased min-h-screen flex flex-col`}
      >
        <div style={{ fontFamily: "var(--font-galindo-font" }}>
          <Header />
        </div>
        <main className="flex-1 flex flex-col">
          <BookingProvider>{children}</BookingProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
