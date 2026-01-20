import { useEffect } from "react";
import "./global.css"
import { initDB } from "./src";
import { HomeScreen } from "./src/features/home/HomeScreen";

export default function Index() {

  useEffect(() => {
    initDB()
  }, [])
  return (
    <HomeScreen />
  );
}
