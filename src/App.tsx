import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeLayout from "./pages/HomeLayout";
import Error from "./pages/Error";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import Careers from "./pages/Careers";
import Resources from "./pages/Resources";
import ContactUs from "./pages/ContactUs";
import { AppProvider } from "./ContextApi";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
        errorElement: <Error />,
      },
      {
        path: "about-us",
        element: <AboutUs />,
        errorElement: <Error />,
      },
      {
        path: "services",
        element: <Services />,
        errorElement: <Error />,
      },
      {
        path: "careers",
        element: <Careers />,
        errorElement: <Error />,
      },
      {
        path: "resources",
        element: <Resources />,
        errorElement: <Error />,
      },
      {
        path: "contact-us",
        element: <ContactUs />,
        errorElement: <Error />,
      },
    ],
  },
]);
const App = () => {
  return (
    <AppProvider>
      <RouterProvider router={router} />;
    </AppProvider>
  );
};

export default App;
