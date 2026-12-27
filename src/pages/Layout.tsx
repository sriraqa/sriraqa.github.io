import { useEffect, useRef } from "react";

import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Cursor from "../components/Cursor";

import "../App.css";

const Layout = () => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // .body is the scroll container, not the window. Links with a hash
  // (e.g. /#portfolio) scroll to their own section instead.
  useEffect(() => {
    if (!location.hash) {
      bodyRef.current?.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="App">
      <Cursor />
      <Navbar />
      <div className="body" ref={bodyRef}>
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
