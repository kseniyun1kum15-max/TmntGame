import { createContext, useContext, useEffect, useState } from "react";
import { verifyToken } from "../api/auth";
import { getToken, saveToken, clearAuthData } from "../utils/storage";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [token, setToken] = useState(getToken());
    const [isAuth, setIsAuth] = useState(!!token);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            if(!token) {
                setIsAuth(false);
                setLoading(false);
                return;
            }

            try {
                await verifyToken();
                setIsAuth(true);
            } catch{
                clearAuthData();
                setToken(null);
                setIsAuth(false);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, [token]);

    const login = (newToken) => {
        saveToken(newToken);
        setToken(newToken);
        setIsAuth(true);
    };

    const logout = () => {
        clearAuthData();
        setToken(null);
        setIsAuth(false);
    };

    return (
        <AuthContext.Provider value={{isAuth, login, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);