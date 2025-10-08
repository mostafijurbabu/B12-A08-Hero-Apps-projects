import { createBrowserRouter } from "react-router-dom";
import Apps from "../Pages/Apps";
import Home from "../Pages/Home";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import AppsDetails from "../Pages/AppsDetails";
import Installation from "../Pages/Installation";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading...</p>,
    children: [
      {
        index: true,
        element: <Home />,
        loader: async () => {
          const res = await fetch("/AppsData.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },
      {
        path: "/apps",
        element: <Apps />,
        loader: async () => {
          const res = await fetch("/AppsData.json");
          if (!res.ok) throw new Error("Failed to load data");
          return res.json();
        },
      },

      {
        path: "/apps/:id",
        element: <AppsDetails />,
        loader: async ({ params }) => {
          const res = await fetch("/AppsData.json");
          const data = await res.json();
          const app = data.find((a) => String(a.id) === params.id);
          if (!app) throw new Response("Not Found", { status: 404 });
          return app;
        },
      },

      {
        path: "/installation",
        element: <Installation />,
      },
    ],
  },
]);

export default router;
