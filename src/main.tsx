import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const here = window.location.pathname.replace(/\/+$/, "") || "/";

// Unknown addresses are served the home page's HTML, so only take over markup made for this address.
if (root.dataset.page === here) {
  hydrateRoot(root, <App />);
} else {
  root.innerHTML = "";
  createRoot(root).render(<App />);
}
