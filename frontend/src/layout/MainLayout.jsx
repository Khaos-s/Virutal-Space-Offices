import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import SecondaryNav from "../components/SecondaryNav";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";
import App from "../App";

function PublicLayout() {
    const { userData } = useContext(AppContext);
    return (
        <div>
            <Navbar />
            <SecondaryNav />
            {/* 👇 child routes will render here */}
            <Outlet />
        </div>
    );
}

export default PublicLayout;
