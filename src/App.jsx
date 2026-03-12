import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import AboutRoute from "./routes/AboutRoute";
import ContactRoute from "./routes/ContactRoute";
import DonateRoute from "./routes/DonateRoute";
import FaqRoute from "./routes/FaqRoute";
import HomeRoute from "./routes/HomeRoute";
import RegistrationRoute from "./routes/RegistrationRoute";
import StaffRoute from "./routes/StaffRoute";
import SiteLayout from "./components/site/SiteLayout";

const primaryRoutes = [
  { path: "/", element: <HomeRoute /> },
  { path: "/about", element: <AboutRoute /> },
  { path: "/registration", element: <RegistrationRoute /> },
  { path: "/donate", element: <DonateRoute /> },
  { path: "/staff", element: <StaffRoute /> },
  { path: "/faq", element: <FaqRoute /> },
  { path: "/contact", element: <ContactRoute /> },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      ...primaryRoutes.map((route) => ({
        index: route.path === "/",
        path: route.path === "/" ? undefined : route.path.slice(1),
        element: route.element,
      })),
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
