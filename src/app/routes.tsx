import { RouteObject, useRoutes } from "react-router-dom";

import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
];

export const AppRoutes = () => {
  return useRoutes(routes);
};
