import React from "react";
import { createRoot } from "react-dom/client";
import { TimezoneApp } from "./TimezoneApp";

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(<TimezoneApp />);
}
