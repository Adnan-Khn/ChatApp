import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router";

import { Toaster } from "react-hot-toast";

import PrivateLayout from "./layouts/PrivateLayout";
import PublicLayout from "./layouts/PublicLayout";

import ChatPage from "./pages/ChatPage";
import AuthPage from "./pages/AuthPage";

const router = createBrowserRouter([
  {
    element: <PrivateLayout />,
    children: [
      {
        path: "/",
        element: <ChatPage />,
      },
    ],
  },
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/auth",
        element: <AuthPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}

export default App;
