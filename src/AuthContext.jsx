import { googleLogout } from "@react-oauth/google";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Baseurl from "./url";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const navigate = useNavigate();
    const [message, Settoastmessage] = useState("");
    const U = localStorage.getItem("user");

    const [user, setUser] = useState(U ? JSON.parse(U) : null);
    const login = (userData) => {
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
        navigate("/");
    };
    const logout = async () => {
        navigate("/");
        localStorage.setItem("user", null);
        setUser(null);
        await fetch(`${Baseurl}api/logout`, {
            credentials: "include",
            method: "POST",
        });
    };
    const isAdmin = user?.Role === "admin";
    useEffect(() => {
        const hello = () => {
            localStorage.setItem("user", null);
            setUser(null);
            navigate("/login");
        };
        window.addEventListener("session:expired", hello);
        return () => window.removeEventListener("session:expired", hello);
    }, []);
    return (
        <AuthContext.Provider
            value={{
                user,
                isAdmin,
                login,
                logout,
                message,
                Settoastmessage,
                setUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
