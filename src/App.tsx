import Portfolio from "./components/Portfolio";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Force dark mode for that premium look
    document.documentElement.classList.add("dark");
  }, []);

  return <Portfolio />;
}
