"use client";

import { useState } from "react";

type LoginFormProp = {
  password: string;
  setPassword: (value: string) => void;
  isLoggedIn: boolean;
  setisLoggedIn: (value: boolean) => void;
};

export const LoginForm = (props: LoginFormProp) => {
  const [message, setMessage] = useState<string>("");

  const handleLogin = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (props.password !== "amigos") {
      setMessage("Wrong password. Try again, amigo!");
      props.setisLoggedIn(false);
    } else {
      setMessage("Login successful!");
      props.setisLoggedIn(true);
    }
  };

  return (
    <>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          onChange={(e) => props.setPassword(e.target.value)}
        ></input>
        <button>Login</button>
      </form>
      {message && <p>{message}</p>}
    </>
  );
};
