import { Outlet, useNavigation } from "react-router-dom";
import Loading from "./Loading";
import Navbar from "../component/Navbar/Navbar";
import Footer from "../component/Footer/Footer";

const HomeLayout = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <>
      <main>
        <Navbar />
        {isLoading ? <Loading /> : <Outlet />}
        <Footer />
      </main>
    </>
  );
};

export default HomeLayout;
