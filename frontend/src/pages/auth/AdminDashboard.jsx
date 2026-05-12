// src/pages/admin/AdminDashboard.jsx

import { useEffect, useState } from "react";
import { getAdminDashboard } from "../../api/admin";
import AdminCard from "../../components/AdminCard";

export default function AdminDashboard() {

  // =========================
  // STATE
  // =========================
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  // active tab
  const [activeTab, setActiveTab] = useState("pets");

  // =========================
  // FETCH DASHBOARD DATA
  // =========================
  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const response = await getAdminDashboard();

      setDashboardData(response.data.data);

    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (!dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold text-red-500">
        Failed To Load Dashboard
      </div>
    );
  }

  // =========================
  // TAB BUTTON STYLE
  // =========================
  const tabStyle = (tabName) =>
    `px-5 py-3 rounded-xl font-medium transition ${
      activeTab === tabName
        ? "bg-black text-white shadow-md"
        : "bg-white text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* ========================= */}
      {/* HEADER                    */}
      {/* ========================= */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-black mb-2">
          Admin Dashboard
        </h1>

        <p className="text-gray-600">
          Overview of pets, users, adoption requests, and reviews.
        </p>
      </div>

      {/* ========================= */}
      {/* TABS                      */}
      {/* ========================= */}
      <div className="flex flex-wrap gap-3 mb-8">

        <button
          onClick={() => setActiveTab("pets")}
          className={tabStyle("pets")}
        >
          🐶 Pets
        </button>

        <button
          onClick={() => setActiveTab("requests")}
          className={tabStyle("requests")}
        >
          📋 Requests
        </button>

        <button
          onClick={() => setActiveTab("users")}
          className={tabStyle("users")}
        >
          👥 Users
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={tabStyle("reviews")}
        >
          ⭐ Reviews
        </button>

      </div>

      {/* ========================= */}
      {/* PETS TAB                  */}
      {/* ========================= */}
      {activeTab === "pets" && (
        <div className="bg-white rounded-3xl shadow-md p-6">

          <h2 className="text-3xl font-bold mb-6">
            Pets Statistics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            <AdminCard
              title="Total Pets"
              value={dashboardData.totalPets}
            />

            <AdminCard
              title="Pending Pets"
              value={dashboardData.pendingPets}
            />

            <AdminCard
              title="Approved Pets"
              value={dashboardData.approvedPets}
            />

            <AdminCard
              title="Rejected Pets"
              value={dashboardData.rejectedPets}
            />

            <AdminCard
              title="Adopted Pets"
              value={dashboardData.adoptedPets}
            />

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* REQUESTS TAB              */}
      {/* ========================= */}
      {activeTab === "requests" && (
        <div className="bg-white rounded-3xl shadow-md p-6">

          <h2 className="text-3xl font-bold mb-6">
            Adoption Requests
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">

            <AdminCard
              title="Total Requests"
              value={dashboardData.totalAdoptionRequests}
            />

            <AdminCard
              title="Pending Requests"
              value={dashboardData.pendingAdoptionRequests}
            />

            <AdminCard
              title="Approved Requests"
              value={dashboardData.approvedAdoptionRequests}
            />

            <AdminCard
              title="Rejected Requests"
              value={dashboardData.rejectedAdoptionRequests}
            />

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* USERS TAB                 */}
      {/* ========================= */}
      {activeTab === "users" && (
        <div className="bg-white rounded-3xl shadow-md p-6">

          <h2 className="text-3xl font-bold mb-6">
            Users Statistics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">

            <AdminCard
              title="Total Users"
              value={dashboardData.totalUsers}
            />

            <AdminCard
              title="Total Owners"
              value={dashboardData.totalOwners}
            />

            <AdminCard
              title="Total Adopters"
              value={dashboardData.totalAdopters}
            />

            <AdminCard
              title="Pending Approval Users"
              value={dashboardData.pendingApprovalUsers}
            />

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* REVIEWS TAB               */}
      {/* ========================= */}
      {activeTab === "reviews" && (
        <div className="bg-white rounded-3xl shadow-md p-6">

          <h2 className="text-3xl font-bold mb-6">
            Reviews Statistics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <AdminCard
              title="Total Reviews"
              value={dashboardData.totalReviews}
            />

            <AdminCard
              title="Average Rating"
              value={dashboardData.averageRating}
            />

          </div>
        </div>
      )}

    </div>
  );
}