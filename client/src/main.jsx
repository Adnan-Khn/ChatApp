import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/react";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { WallpaperProvider } from "./context/WallpaperContext";
import AuthInitializer from "./components/AuthInitializer.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <WallpaperProvider>
      <ClerkProvider>
        <AuthInitializer>
          <App />
        </AuthInitializer>
      </ClerkProvider>
    </WallpaperProvider>
  </ThemeProvider>,
);
