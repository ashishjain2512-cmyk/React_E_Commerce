import { createBrowserRouter } from "react-router-dom";

import RootLayout from "../Layout/RootLayout/RootLayout";
import ProductDetails from "../Components/Products/ProductDetails/ProductDetails";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import NotFound from "../pages/NotFound/NotFound";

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
                path: "*",
                element: <NotFound />
            }
        ]
    },

])

export default router;