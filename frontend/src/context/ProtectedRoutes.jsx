import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "./AppContext";

export default function ProtectedRoutes({ roles }) {
    const { isLoggedIn, userData } = useContext(AppContext);

    // Not logged in → kick to login
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    // Logged in but wrong role → kick to homepage
    if (roles && !roles.includes(userData?.role)) {
        return <Navigate to="/" replace />;
    }

    // Otherwise, render child routes
    return <Outlet />;
}
