import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  stopSignalRConnection,
} from "./../realtime/signalr";
import {
  getCurrentUser,
  logout,
} from "../api/auth";

export default function Navbar() {
  const [isOpen, setIsOpen] =
    useState(false);

  const [user, setUser] =
    useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // GET CURRENT USER
  // =========================
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res =
          await getCurrentUser();

        const currentUser =
          res.data?.data;

        // لو مفيش role
        if (!currentUser?.role) {
          setUser(null);

          return;
        }

        setUser(currentUser);
      } catch {
        setUser(null);
      }
    };

    fetchUser();
  }, [location.pathname]);

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = async () => {

  try {

    // stop websocket
    await stopSignalRConnection();

    // backend logout
    await logout();

    // clear local storage
    localStorage.clear();

    // redirect
    navigate("/login");

  } catch (err) {

    console.log(err);
  }
};

  // =========================
  // USER DATA
  // =========================
  const role = user?.role;

  const isApproved =
    user?.status === "Approved";

  // =========================
  // NAV LINKS
  // =========================
  const renderLinks = () => {
    if (!isApproved) return null;

    // =========================
    // ADMIN
    // =========================
    if (role === "Admin") {
      return (
        <>
          <Link to="/">
            Home
          </Link>

          <Link to="/admindashboard">
            Admin Dashboard
          </Link>

          <Link to="/admin">
            User Requests
          </Link>

          <Link to="/petRequests">
            Pet Requests
          </Link>
        </>
      );
    }

    // =========================
    // OWNER
    // =========================
    if (role === "Owner") {
      return (
        <>
          <Link to="/">
            Home
          </Link>

          <Link to="/addPets">
            Add Pets
          </Link>

          <Link to="/petslist">
            Pets List
          </Link>

          <Link to="/mypetsadopted">
            my pets adopted
          </Link>

          <Link to="/reviewowner">
           Reviews
          </Link>
        </>
      );
    }

    // =========================
    // ADOPTER
    // =========================
    if (role === "Adopter") {
      return (
        <>
          <Link to="/">
            Home
          </Link>

          <Link to="/favoritePets">
            Favorite Pets
          </Link>

          <Link to="/adoption">
            Adoption
          </Link>
        </>
      );
    }

    return null;
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* LOGO */}
          <div className="text-2xl font-bold text-blue-600">
            PetAdopt
          </div>

          {/* DESKTOP */}
          <div className="hidden md:flex items-center space-x-6">

            {renderLinks()}

            {isApproved ? (
              <button
                onClick={handleLogout}
                className="
                  bg-red-500
                  text-white
                  px-4
                  py-2
                  rounded
                  hover:bg-red-600
                "
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={() =>
                    navigate("/login")
                  }
                  className="
                    bg-blue-500
                    text-white
                    px-4
                    py-2
                    rounded
                  "
                >
                  Login
                </button>

                <button
                  onClick={() =>
                    navigate("/register")
                  }
                  className="
                    bg-blue-500
                    text-white
                    px-4
                    py-2
                    rounded
                  "
                >
                  Register
                </button>
              </>
            )}

          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden text-2xl"
            onClick={() =>
              setIsOpen(!isOpen)
            }
          >
            ☰
          </button>

        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden flex flex-col space-y-3 pb-4">

            {renderLinks()}

            {isApproved ? (
              <button
                onClick={handleLogout}
                className="
                  bg-red-500
                  text-white
                  px-4
                  py-2
                  rounded
                "
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={() =>
                    navigate("/login")
                  }
                >
                  Login
                </button>

                <button
                  onClick={() =>
                    navigate("/register")
                  }
                >
                  Register
                </button>
              </>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}