"use client";

import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { BookingList } from "./BookingList";

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-baseline pt-20 justify-center bg-green-950">
        <div className="bg-orange-800 p-6 rounded-lg shadow-lg border-2 border-amber-100">
          <LoginForm isLoggedIn={isLoggedIn} setisLoggedIn={setIsLoggedIn} />
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex-col min-h-screen flex items-center justify-center bg-green-950">
        <BookingList isLoggedIn={isLoggedIn} setisLoggedIn={setIsLoggedIn} />
      </div>
    );
  }
};
export default Admin;
