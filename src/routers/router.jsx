import { createBrowserRouter } from "react-router-dom";

import RootLayout from "../Layout/RootLayout/RootLayout";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import NotFound from "../pages/NotFound/NotFound";

import ProductDetails from "../Components/Products/ProductDetails/ProductDetails";
import CartPage from "../pages/CartPage/CartPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "products/:id",
                element: <ProductDetails />
            },
            {
                path: "cart",
                element: <CartPage />
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    },

])

export default router;