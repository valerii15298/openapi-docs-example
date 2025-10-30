/// <reference types="vite/client" />
import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@sane-ts/shadcn-ui";
import { setupMonacoWorkers } from "openapi-docs";
import { App } from "#app";
import "./index.css";
import "./style.css";

setupMonacoWorkers();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <Suspense fallback={"Loading..."}>
        <App />
      </Suspense>
    </ThemeProvider>
  </StrictMode>,
);
