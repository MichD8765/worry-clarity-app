import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { WorryProvider } from "./context/WorryContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WorryProvider>
      <App />
    </WorryProvider>
  </React.StrictMode>
);
