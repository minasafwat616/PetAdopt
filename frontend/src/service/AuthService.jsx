import Cookies from "js-cookie";
import { getRoleFromToken } from "../utils/jwt";

export const saveAuthData = (token) => {
  // save token in cookies
  Cookies.set("jwt", token, {
    expires: 7, // 7 days
    secure: false,
    sameSite: "Strict",
  });

  // extract role from token
  const role = getRoleFromToken(token);

  // save role in cookies
  if (role) {
    Cookies.set("role", role, {
      expires: 7,
      secure: false, 
      sameSite: "Strict",
    });
  }

  return role;
};

export const getRole = () => {
  return Cookies.get("role");
};

export const getToken = () => {
  return Cookies.get("jwt");
};

export const logout = () => {
  Cookies.remove("jwt");
  Cookies.remove("role");
};