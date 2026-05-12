import { Routes, Route } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import HomePage from "../pages/auth/HomePage";
import AdminRequests from "../pages/auth/AdminRequests";
import AdminRequestPets from "../pages/auth/AdminRequestpets";
import WaitingApproval from "../pages/auth/WaitingApproval";
import FavoritePets from "../pages/auth/FavoritePets";
import UpdateReviewPage from "../pages/ReviewUpdatePage";
import AddPets from "../pages/AddPets";
import PetDetails from "../pages/PetDetails";
import PetsList from "../pages/PetsList";
import MyPetsAdopted from "../pages/MyPetsAdopted";

import NotFound from "../pages/errors/NotFound";
import Forbidden from "../pages/errors/Forbidden";

import ProtectedRoute from "./ProtectedRoute";
import AdminDashboard from "../pages/auth/AdminDashboard"
import EditPet from "../pages/EditPet";
import AdoptionForAdopter from "../pages/AdoptionForAdopter"
import AddReviewPage from "../pages/AddReviewPage"
import ShowReviewPage from "../pages/ShowReviewPage";
import ReviewOwnerPage from "../pages/ReviewOwnerPage"
export default function AppRoutes() {
  return (
    <Routes>

      {/* =========================
          PUBLIC ROUTES
      ========================= */}

      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/waiting-approval" element={<WaitingApproval />} />

      {/* =========================
          ANY LOGGED IN USER
      ========================= */}

      <Route
        path="/pets/:id"
        element={
          <ProtectedRoute>
            <PetDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/showreviews/:id"
        element={
          <ProtectedRoute>
            <ShowReviewPage/>
          </ProtectedRoute>
        }
      />
      <Route
        path="/updatereview/:id"
        element={
          <ProtectedRoute>
            <UpdateReviewPage/>
          </ProtectedRoute>
        }
      />

      <Route
        path="/addreview/:id"
        element={
          <ProtectedRoute>
            <AddReviewPage/>
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/Adoption"
        element={
          <ProtectedRoute>
            <AdoptionForAdopter />
          </ProtectedRoute>
        }
      />

      <Route
        path="/favoritePets"
        element={
          <ProtectedRoute>
            <FavoritePets />
          </ProtectedRoute>
        }
      />

      {/* =========================
          OWNER ROUTES
      ========================= */}

      <Route
        path="/addpets"
        element={
          <ProtectedRoute allowedRole="Owner">
            <AddPets />
          </ProtectedRoute>
        }

      />
      <Route
        path="/editpets/:id"
        element={
          <ProtectedRoute allowedRole="Owner">
            <EditPet />
          </ProtectedRoute>
        }
      />

      <Route
        path="/petslist"
        element={
          <ProtectedRoute allowedRole="Owner">
            <PetsList />
          </ProtectedRoute>
        }
      />


      <Route
        path="/reviewowner"
        element={
          <ProtectedRoute allowedRole="Owner">
            <ReviewOwnerPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mypetsadopted"
        element={
          <ProtectedRoute allowedRole="Owner">
            <MyPetsAdopted />
          </ProtectedRoute>
        }
      />
      {/* =========================
          ADMIN ROUTES
      ========================= */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminRequests />
          </ProtectedRoute>
        }
      />

      <Route
        path="/petRequests"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminRequestPets />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admindashboard"
        element={
          <ProtectedRoute allowedRole="Admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* =========================
          ERROR PAGES
      ========================= */}

      <Route path="/forbidden" element={<Forbidden />} />
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}