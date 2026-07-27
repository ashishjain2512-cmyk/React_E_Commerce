import { Outlet } from "react-router";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

export default function RootLayout() {
    return (
        <>
        <header classname = "fixed-top">
            <Navbar />
        </header>
        <main classname = "">
            <Outlet />
        </main>
        <footer>
            <Footer />
        </footer>
        </>
    )
}