import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet, useLocation } from "react-router-dom";
import Banner from "../Pages/Banner";

const MainLayout = () => {
  const location = useLocation;
  const isHome = location.pathname === "/";
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {isHome && <Banner />}
      <div className="max-w-screen-xl mx-auto w-full px-4 md:px-8 lg:px-12 flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
