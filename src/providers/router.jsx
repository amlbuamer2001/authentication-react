import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/RootLayout";
import Home from "../routes/Home";
import PageNotFound from "../routes/PageNotFound";
import Login from "../components/Auth/Login";
import Register from "../components/Auth/Register";
import ConfirmCode from "../components/Auth/ConfirmCode";
import Profile from "../routes/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <PageNotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
        {
        path: "signin",
        element: <Login />,
      },
        {
        path: "signup",
        element: <Register />,
      },
        {
        path: "confirm-code",
        element: <ConfirmCode />,
      },
        {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);
