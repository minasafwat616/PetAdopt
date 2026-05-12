import { api } from "./axios";


// Login
export const login = (data) => {
    return api.post("/api/Auth/login", data);
};

// Register
export const register = (data) => {
    return api.post("/api/Auth/register", data);
};

export const getCurrentUser = () => {
    return api.get("/api/Auth/me");
};

// logout
export const logout = () => {
    return api.post("/api/Auth/logout");
};

export const refreshToken = (data) => {
    return api.post("/api/Auth/refresh-token",data);
};




