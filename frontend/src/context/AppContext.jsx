import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";

axios.defaults.withCredentials = true; // always send cookies
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const backEndUrl = import.meta.env.VITE_BACKEND_URL;

    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return JSON.parse(localStorage.getItem("isLoggedIn")) || false;
    });
    const [userData, setUserData] = useState(() => {
        return JSON.parse(localStorage.getItem("userData")) || null;
    });



    // ✅ check auth state with backend
    const getAuthState = async () => {
        try {
            if (backEndUrl) {
                const { data } = await axios.get(`${backEndUrl}/api/auth/is-auth`);
                if (data.success) {
                    setIsLoggedIn(true);
                    await fetchUserData();
                } else {
                    setIsLoggedIn(false);
                    setUserData(null);
                }
            } else {
                // ✅ fallback if no backend
                setIsLoggedIn(true);
                setUserData({ role: "admin", name: "Demo Admin" });
            }
        } catch (error) {
            setIsLoggedIn(false);
            setUserData(null);
        }
    };

    // ✅ fetch full user info
    const fetchUserData = async () => {
        try {
            const { data } = await axios.get(`${backEndUrl}/api/user/data`);
            if (data.success) {
                setUserData(data.userData);
            } else {
                setUserData(null);
                toast.error(data.message);
            }
        } catch (error) {
            setUserData(null);
            toast.error(error.response?.data?.message || "Failed to fetch user data");
        }
    };

    useEffect(() => {
        getAuthState();
    }, []);

    const value = {
        backEndUrl,
        isLoggedIn,
        setIsLoggedIn,
        userData,
        setUserData,
        fetchUserData,
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
