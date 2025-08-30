import {
    LayoutDashboard,
    Building,
    Plus,
    Calendar,
    MessageSquare,
    Settings,
} from "lucide-react";
import { AppContext } from "../context/AppContext";
import { useNavigate, Outlet } from "react-router-dom";
import { useContext, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import SideBarLayout from "./SideBarLayout";

// 🔹 Nav items per role
const navItemsByRole = {
    admin: [
        { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
        { icon: Building, label: "Manage Offices", id: "manage" },
        { icon: Plus, label: "Add New Office", id: "add" },
        { icon: Calendar, label: "Bookings", id: "bookings" },
        { icon: MessageSquare, label: "Messages", id: "messages" },
        { icon: Settings, label: "Settings", id: "settings" },
    ],
    OfficeOwner: [
        { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
        { icon: Building, label: "My Offices", id: "manage" },
        { icon: Calendar, label: "Bookings", id: "bookings" },
        { icon: MessageSquare, label: "Messages", id: "messages" },
    ],
};

export default function AdminLayout() {
    const navigate = useNavigate();
    const { userData, backEndUrl, setUserData, setIsLoggedIn } =
        useContext(AppContext);

    // 🔹 Active section state (per role)
    const [activeSection, setActiveSection] = useState("dashboard");

    const logout = async () => {
        try {
            const { data } = await axios.post(`${backEndUrl}/api/auth/logout`);
            if (data.success) {
                setIsLoggedIn(false);
                setUserData(null);
                navigate("/");
                toast.success("You have been logged out.");
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // 🔹 Dynamic nav + portal title
    const role = userData?.role || "guest";
    const navItems = navItemsByRole[role] || [];
    const portalTitle =
        role === "admin"
            ? "Admin Portal"
            : role === "OfficeOwner"
                ? "Office Owner Portal"
                : "Portal";

    return (
        <div className="flex h-screen">
            <SideBarLayout
                portalTitle={portalTitle}
                navItems={navItems}
                activeSection={activeSection}
                onSectionChange={setActiveSection}
                onLogout={logout}
            />

            {/* 🔹 Nested routes get context */}
            <main className="flex-1 p-6">
                <Outlet context={{ activeSection, onSectionChange: setActiveSection }} />
            </main>
        </div>
    );
}
