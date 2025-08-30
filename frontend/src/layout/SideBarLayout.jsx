import {
    LayoutDashboard,
    Building,
    Plus,
    Calendar,
    MessageSquare,
    Settings,
    LogOut,
    Users
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { AppContext } from "../context/AppContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";

// 🔹 Role-based nav items
const navItemsByRole = {
    admin: [
        { icon: LayoutDashboard, label: "Dashboard", id: "dashboard", path: "/admin/dashboard" },
        { icon: Building, label: "Manage Offices", id: "manage", path: "/admin/manage" },
        { icon: Users, label: "Manage Users", id: "users", path: "/admin/manageuser" },
        { icon: Calendar, label: "Bookings", id: "bookings", path: "/admin/bookings" },
        { icon: MessageSquare, label: "Messages", id: "messages", path: "/admin/messages" },
        { icon: Settings, label: "Settings", id: "settings", path: "/admin/settings" }
    ],
    OfficeOwner: [
        { icon: LayoutDashboard, label: "Dashboard", id: "dashboard", path: "/owner/dashboard" },
        { icon: Building, label: "My Offices", id: "manage", path: "/owner/manage" },
        { icon: Plus, label: "Add New Office", id: "add", path: "/owner/add" },
        { icon: Calendar, label: "Bookings", id: "bookings", path: "/owner/bookings" },
        { icon: MessageSquare, label: "Messages", id: "messages", path: "/owner/messages" },
        { icon: Settings, label: "Settings", id: "settings", path: "/owner/settings" }
    ]
};

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { userData, backEndUrl, setUserData, setIsLoggedIn } =
        useContext(AppContext);

    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        // Sync activeSection with current pathname
        const currentPath = location.pathname.split("/").pop();
        setActiveSection(currentPath);
    }, [location.pathname]);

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

    const role = userData?.role || "user";
    const items = navItemsByRole[role] || [];

    const portalTitle =
        role === "admin"
            ? "Admin Portal"
            : role === "OfficeOwner"
                ? "Office Owner Portal"
                : "Portal";

    return (
        <div className="w-64 bg-sidebar border-r border-sidebar-border h-full flex flex-col">
            {/* Title */}
            <div className="p-6">
                <h2 className="text-lg font-medium text-sidebar-foreground">
                    {portalTitle}
                </h2>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4">
                <div className="space-y-1">
                    {items.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.id;
                        return (
                            <Button
                                key={item.id}
                                variant="ghost"
                                className={`w-full justify-start hover:bg-sidebar-accent ${isActive
                                    ? "bg-blue-500 text-white hover:bg-blue-600"
                                    : "text-sidebar-foreground"
                                    }`}
                                onClick={() => navigate(item.path)}
                            >
                                <Icon className="w-4 h-4 mr-3" />
                                {item.label}
                            </Button>
                        );
                    })}
                </div>

                <Separator className="my-4 bg-sidebar-border" />

                {/* Logout only if logged in */}
                {userData && (
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
                        onClick={logout}
                    >
                        <LogOut className="w-4 h-4 mr-3" />
                        Logout
                    </Button>
                )}
            </nav>
        </div>
    );
}
