import { useEffect, useState } from "react";
import RequestTabs from "../../components/RequestTabs";
import RequestCard from "../../components/RequestCard";
import ConfirmModal from "../../components/auth/ConfirmModal";

import {
  getPendingRequests,
  getAllAdopters,
  getAllOwners,
  deleteUser,
  approveRequest,
  rejectRequest,
} from "../../api/admin";

export default function AdminRequests() {

  const [activeTab, setActiveTab] = useState("pending");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // =========================
  // FETCH DATA
  // =========================
  const fetchData = async (tab) => {
    try {
      let res;
      let users = [];

      if (tab === "pending") {
        res = await getPendingRequests();
        users = res.data?.data || [];
      }

      if (tab === "adopters") {
        res = await getAllAdopters();
        users = (res.data?.data || []).filter(u => u.status === "Approved");
      }

      if (tab === "owners") {
        res = await getAllOwners();
        users = (res.data?.data || []).filter(u => u.status === "Approved");
      }

      return users;

    } catch (err) {
      console.log(err);
      return [];
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const result = await fetchData(activeTab);
      setData(result);
      setLoading(false);
    };

    load();
  }, [activeTab]);

  // polling
  useEffect(() => {
    const interval = setInterval(async () => {
      const result = await fetchData(activeTab);
      setData(result);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeTab]);

  // =========================
  // ACTIONS
  // =========================
  const handleApprove = async (id) => {
    try {
      await approveRequest(id);
      setData(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectRequest(id);
      setData(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const openDeleteModal = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      setData(prev => prev.filter(u => u.id !== selectedId));
      await deleteUser(selectedId);
    } catch (err) {
      console.log(err);
    } finally {
      setShowModal(false);
      setSelectedId(null);
    }
  };

  const cancelDelete = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-10">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage users & approvals
        </p>
      </div>

      {/* TABS */}
      <div className="mb-6">
        <RequestTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>

      {/* CONTENT */}
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : data.length === 0 ? (
        <p className="text-gray-500">No data found</p>
      ) : (
        <div className="grid gap-5">

          {data.map(item => (
            <RequestCard
              key={item.id}
              request={item}
              type={activeTab}
              onDelete={openDeleteModal}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          ))}

        </div>
      )}

      {/* MODAL */}
      <ConfirmModal
        open={showModal}
        title="Delete User"
        message="Are you sure you want to delete this user?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

    </div>
  );
}