import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner";
import { AppContext } from "../context/AppContext";
import axios from "axios";

export default function Navbar() {
    const navigate = useNavigate();
    const { userData, backEndUrl, setUserData, setIsLoggedIn, loading } =
        useContext(AppContext);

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

    return (
        <header className="bg-white border-border shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <Building2 className="h-8 w-8 text-primary" />
                        <span className="text-xl text-primary">Virtual Space</span>
                    </Link>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-md mx-8">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Search office spaces, meeting rooms..."
                                className="pl-10"
                            />
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center space-x-4">
                        <Link to="/contact">
                            <Button variant="ghost">Contact Us</Button>
                        </Link>

                        {/* ✅ Fix conditional rendering */}
                        {loading ? null : userData ? (
                            <Button onClick={logout} variant="ghost">
                                Logout
                            </Button>
                        ) : (
                            <>
                                <Link to="/login">
                                    <Button variant="ghost">Login</Button>
                                </Link>
                                <Link to="/register">
                                    <Button className="bg-black text-white">Register</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
