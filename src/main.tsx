import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/manrope";
import "./index.css";

const mount = document.getElementById("medicine-reference-root");

if (!mount) {
  throw new Error("Missing #medicine-reference-root mount point");
}

createRoot(mount).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
