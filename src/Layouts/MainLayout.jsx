import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import Banner from "../Pages/Banner";

const MainLayout = () => {
  const location = useLocation();
  const navigation = useNavigation();
  const isHome = location.pathname === "/";

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {navigation.state === "loading" && (
        <div className="fixed top-0 left-0 right-0 h-1 z-50">
          <div className="h-full animate-pulse bg-blue-600" />
        </div>
      )}
      {isHome && <Banner />}
      <div className="max-w-screen-xl mx-auto w-full px-4 md:px-8 lg:px-12 flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
