import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Analytics } from "@vercel/analytics/react";
import AppRoutes from "./AppRoutes";

const App = () => (
  <HelmetProvider>
    <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
      <AppRoutes />
    </BrowserRouter>
    <Analytics />
  </HelmetProvider>
);

export default App;
