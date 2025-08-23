import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import Post_store from "./store/Post-store.jsx";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";
import { AuthProvider } from "./store/Auth-Context.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Post_store>
          <App />
        </Post_store>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
