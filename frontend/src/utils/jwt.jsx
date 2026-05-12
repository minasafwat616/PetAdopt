import { jwtDecode } from "jwt-decode";

export const decodeToken = (token) => {
    try {
    return jwtDecode(token);
    } catch  {
    console.log("Invalid token");
    return null;
    }
};

export const getRoleFromToken = (token) => {
    const decoded = decodeToken(token);

    return decoded?.[
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ];
};