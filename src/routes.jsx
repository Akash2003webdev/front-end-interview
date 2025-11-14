import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./AppLayout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";

import NotFound from "./pages/NotFound";

const token = localStorage.getItem("accessToken");
const isAuth = token ? true : false;

const isAdmin = () => localStorage.getItem("role") === "admin";
// console.log(isAdmin());

console.log(isAuth);
console.log(isAdmin());
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: isAuth ? <Dashboard /> : <Login /> },

      { path: "admin", element: isAuth && isAdmin() ? <Admin /> : <Login /> },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
