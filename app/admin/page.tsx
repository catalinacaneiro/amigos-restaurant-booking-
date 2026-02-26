"use client";

import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { BookingList } from "./BookingList";

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-600">
        <div className="bg-green-950 p-6 rounded-lg shadow-lg">
          <LoginForm isLoggedIn={isLoggedIn} setisLoggedIn={setIsLoggedIn} />
        </div>
      </div>
    );
  } else {
    return (
      <div className="flex-col min-h-screen flex items-center justify-center bg-white">
        <BookingList isLoggedIn={isLoggedIn} setisLoggedIn={setIsLoggedIn} />
      </div>
    );
  }
};
export default Admin;
