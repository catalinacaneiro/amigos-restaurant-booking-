"use client";

import { useState } from "react";

type LoginFormProp = {
  isLoggedIn: boolean;
  setisLoggedIn: (value: boolean) => void;
};

export const LoginForm = (props: LoginFormProp) => {
  const [message, setMessage] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== "amigos") {
      setMessage("Wrong password. Try again, amigo!");
      props.setisLoggedIn(false);
    } else {
      setMessage("Login successful!");
      props.setisLoggedIn(true);
    }
  };

  return (
    <>
      <h2 className="text-xl flex justify-self-center pb-4 text-amber-100">
        Admin Login:
      </h2>
      <form onSubmit={handleLogin} className="flex gap-5">
        <input
          type="text"
          onChange={(e) => setPassword(e.target.value)}
          className="bg-amber-50 text-black rounded-4xl pl-2"
        ></input>
        <button className="bg-green-950 rounded-2xl px-2 text-amber-100">
          Login
        </button>
      </form>
      {message && <p className="pt-4 justify-self-center">{message}</p>}
    </>
  );
};
