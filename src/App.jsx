import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import SiteLayout from "./components/site/SiteLayout";

const PlaceholderRoute = ({ title, summary }) => (
  <section className="route-placeholder">
    <div className="container route-placeholder__inner">
      <p className="route-placeholder__eyebrow">Phase 2 shell foundation</p>
      <h1>{title}</h1>
      <p>{summary}</p>
    </div>
  </section>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      {
        index: true,
        element: (
          <PlaceholderRoute
            title="Camp Indigo Point"
            summary="The route shell is now in place. Phase 2 plan 02 will replace this placeholder with the audience gateway homepage."
          />
        ),
      },
      {
        path: "about",
        element: (
          <PlaceholderRoute
            title="About Camp"
            summary="This route is registered and ready for centralized content wiring in the next task."
          />
        ),
      },
      {
        path: "registration",
        element: (
          <PlaceholderRoute
            title="Registration"
            summary="This route is registered and will be connected to the registration content module next."
          />
        ),
      },
      {
        path: "donate",
        element: (
          <PlaceholderRoute
            title="Donate"
            summary="This route is registered and ready for donor-focused content composition in the next task."
          />
        ),
      },
      {
        path: "staff",
        element: (
          <PlaceholderRoute
            title="Staff"
            summary="This route is registered and ready for staff content wiring in the next task."
          />
        ),
      },
      {
        path: "faq",
        element: (
          <PlaceholderRoute
            title="FAQ"
            summary="This route is registered and ready for FAQ module wiring in the next task."
          />
        ),
      },
      {
        path: "contact",
        element: (
          <PlaceholderRoute
            title="Contact"
            summary="This route is registered and ready for contact content wiring in the next task."
          />
        ),
      },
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
