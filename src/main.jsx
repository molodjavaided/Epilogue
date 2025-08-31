import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import OldApp from "./components/OldApp.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App message={"Функциональный компонент"} />
    <OldApp message={"Классовый компонент"} />
  </StrictMode>
);
