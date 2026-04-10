import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// ✅ Default DARK mode set
document.body.classList.add("dark");

createRoot(document.getElementById("root")!).render(<App />);