import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Global styles and Tailwind CSS
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
