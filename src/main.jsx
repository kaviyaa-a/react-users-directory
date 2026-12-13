import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import ThemeProvider from "./ThemeContext.jsx";
import FavoriteProvider from "./FavoriteContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <FavoriteProvider>
          <App />
        </FavoriteProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
