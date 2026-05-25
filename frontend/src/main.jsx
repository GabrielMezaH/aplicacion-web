import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { BibliotecaProvider } from "./context/BibliotecaContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <BibliotecaProvider>
        <App />
      </BibliotecaProvider>
    </BrowserRouter>
  </React.StrictMode>
);
