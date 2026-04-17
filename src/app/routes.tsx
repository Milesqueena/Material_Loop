import { createHashRouter as createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./pages/Home";
import CircularMarket from "./pages/CircularMarket";
import AssetListing from "./pages/AssetListing";
import SpatialDashboard from "./pages/SpatialDashboard";
import PassportCenter from "./pages/PassportCenter";
import ProjectCenter from "./pages/ProjectCenter";
import MaterialDetail from "./pages/MaterialDetail";
import ReserveMaterial from "./pages/ReserveMaterial";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "market", Component: CircularMarket },
      { path: "market/:id", Component: MaterialDetail },
      { path: "reserve", Component: ReserveMaterial },
      { path: "list", Component: AssetListing },
      { path: "dashboard", Component: SpatialDashboard },
      { path: "passport", Component: PassportCenter },
      { path: "projects", Component: ProjectCenter },
      { path: "*", Component: NotFound },
    ],
  },
]);
