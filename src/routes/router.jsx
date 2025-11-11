import Home from "../pages/Home";
import About from "../pages/About";
import MyCart from "../pages/MyCart";
import ProductDetail from "../pages/ProductDetail";
import ErrorPage from "../pages/ErrorPage";
import { createBrowserRouter } from "react-router-dom";
import Layout from "../component/Layout";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement:<ErrorPage/>,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/my-cart",
        element: <MyCart />
      },
      {
        path: "/product-detail/:productSlug",
        element: <ProductDetail />
      },
    ]
  }
]);

export default router;