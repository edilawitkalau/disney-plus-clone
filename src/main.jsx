import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { loadMovies } from "./movies";
import "./index.css";

loadMovies().finally(() => createRoot(document.getElementById("root")).render(
  <BrowserRouter><App /></BrowserRouter>
));
