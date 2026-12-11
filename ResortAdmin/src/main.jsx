import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import './index.css'
import store from "./app/store";
import "react-toastify/dist/ReactToastify.css";
import AuthBootstrap from "./Components/AuthBootstrap";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AuthBootstrap />
  </Provider>
);
