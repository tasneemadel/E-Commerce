import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../ScrollToTop/ScrollToTop";

export default function Layout() {
  return (
    <div>
      <ScrollToTop/>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
