import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import "./index.css";

import PredictionProvider from "./context/PredictionContext.jsx";

import ThemeProvider from "./context/ThemeContext.jsx";

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <PredictionProvider>

      <ThemeProvider>

        <App />

      </ThemeProvider>

    </PredictionProvider>

  </React.StrictMode>

);