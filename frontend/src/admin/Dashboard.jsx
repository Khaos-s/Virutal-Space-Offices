import { Button } from "../components/ui/button";
import { Plus } from "lucide-react";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";


import { useOutletContext } from "react-router-dom";

export default function Dashboard() {
    const { activeSection } = useOutletContext();
    const { userData } = useContext(AppContext);


    const renderDashboardOverview = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-medium">Dashboard Overview</h1>
                <Button className="flex items-center space-x-2">
                    <Plus className="w-4 h-4" />
                    <span>Add New Office</span>
                </Button>
            </div>
        </div>
    );

    const renderManageOffices = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-medium">Manage Offices</h1>
                <Button className="flex items-center space-x-2">
                    <Plus className="w-4 h-4" />
                    <span>Add New Office</span>
                </Button>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (activeSection) {
            case "dashboard": return renderDashboardOverview();
            case "manage": return renderManageOffices();
            case "add": return <p>Add New Office form here…</p>;
            case "bookings": return <p>Bookings management interface…</p>;
            case "messages": return <p>Messages interface…</p>;
            case "settings": return <p>Settings panel…</p>;
            default: return renderDashboardOverview();
        }
    };

    return <div>{renderContent()}</div>;
}
