import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Products from "./components/Products/Products";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Brands from "./components/Brands/Brands";
import Cart from "./components/Cart/Cart";
import Notfound from "./components/Notfound/Notfound";
import { UserContextProvider } from "./context/userContext";
import ProductedRoutes from "./components/ProductedRoutes/ProductedRoutes";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import CartContextProvider from "./context/cartContext";
import { Toaster } from "react-hot-toast";
import Checkout from "./components/Checkout/Checkout";
import AllOrders from "./components/AllOrders/AllOrders";
import Home from "./components/Home/Home";
import Wishlist from "./components/Wishlist/Wishlist";

function App() {
  let routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,

      children: [
        {
          index: true,
          element: (
            <ProductedRoutes>
              <Home />
            </ProductedRoutes>
          ),
        },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },

        {
          path: "products",
          element: (
            <ProductedRoutes>
              <Products />
            </ProductedRoutes>
          ),
        },
        {
          path: "brands",
          element: (
            <ProductedRoutes>
              <Brands />
            </ProductedRoutes>
          ),
        },
        {
          path: "cart",
          element: (
            <ProductedRoutes>
              <Cart />
            </ProductedRoutes>
          ),
        },
        {
          path: "checkout",
          element: (
            <ProductedRoutes>
              <Checkout />
            </ProductedRoutes>
          ),
        },
        {
          path: "allorders",
          element: (
            <ProductedRoutes>
              <AllOrders />
            </ProductedRoutes>
          ),
        },
        {
          path: "productDetails/:id",
          element: (
            <ProductedRoutes>
              <ProductDetails />
            </ProductedRoutes>
          ),
        },
        {
          path: "wishlist",
          element: (
            <ProductedRoutes>
              <Wishlist />
            </ProductedRoutes>
          ),
        },
        { path: "*", element: <Notfound /> },
      ],
    },
  ], {
    basename: import.meta.env.BASE_URL,
  });

  return (
    <>
      <CartContextProvider>
        <UserContextProvider>
          <RouterProvider router={routers} />
          <Toaster />
        </UserContextProvider>
      </CartContextProvider>
    </>
  );
}

export default App;
