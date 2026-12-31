import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.tsx";
import { LanguageProvider } from "./lib/LanguageContext.tsx";
import { StatusGate } from "./components/StatusPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <StatusGate known={/^\/(index\.html)?$/}>
        <App />
      </StatusGate>
    </LanguageProvider>
  </StrictMode>
);
