import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Navcare from "./pages/Navcare";
import ReactAnimations from "./pages/ReactAnimations";
import Interac from "./pages/Interac";
import ScrapCard from "./pages/ScrapCard";
import ArtProjects from "./pages/ArtProjects";
import NoPage from "./pages/NoPage";

// Keep previously shared links working: /#/about and /about.html -> /about
const { pathname, search, hash } = window.location;
if (hash.startsWith("#/")) {
  window.history.replaceState(null, "", hash.slice(1));
} else if (pathname.endsWith(".html")) {
  const cleanPath = pathname.replace(/(\/index)?\.html$/, "") || "/";
  window.history.replaceState(null, "", cleanPath + search + hash);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "navcare", element: <Navcare /> },
      // { path: 'Newsbear', element: <Newsbear /> },
      { path: "react-animations", element: <ReactAnimations /> },
      { path: "interac", element: <Interac /> },
      { path: "scrapcard", element: <ScrapCard /> },
      { path: "art", element: <ArtProjects /> },
      { path: "*", element: <NoPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
