import { Stack } from "expo-router";
import { createContext, useState } from "react";

export const AuthContext = createContext({
  email: "",
  setEmail: (email: string) => {},
  isLoggedIn: false,
  setIsLoggedIn: (value: boolean) => {},
});

export default function Layout() {
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AuthContext.Provider value={{ email, setEmail, isLoggedIn, setIsLoggedIn }}>
      <Stack screenOptions={{ headerShown: false }} />
    </AuthContext.Provider>
  );
}