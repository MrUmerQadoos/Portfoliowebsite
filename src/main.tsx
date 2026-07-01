import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { DataStoreProvider } from "./store/DataStore";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DataStoreProvider>
      <App />
    </DataStoreProvider>
  </StrictMode>
);
