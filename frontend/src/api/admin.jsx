import { api } from "./axios";

// 🟡 Pending
export const getPendingRequests = () =>
  api.get("/api/Admin/pending-users");

// 🟢 Approved adopters
export const getAllAdopters = () =>
  api.get("/api/Admin/all-adopters");

// 🟢 Approved owners
export const getAllOwners = () =>
  api.get("/api/Admin/all-owners");

// ✅ Approve
export const approveRequest = (id) =>
  api.put(`/api/Admin/approve/${id}`);

// ❌ Reject
export const rejectRequest = (id) =>
  api.put(`/api/Admin/reject/${id}`);
// Delete

// Delete
export const deleteUser = (id) =>
  api.delete(`/api/Admin/delete-user/${id}`);

// ======================================================

// GET ALL Pending
export const getPendingPets = () =>
  api.get("/api/Admin/pending-pets");
// get accept pets
export const getAcceptPet = () =>
  api.get("/api/Admin/approved-pets");
// get reject pets
export const getRejectPet = () =>
  api.get("/api/Admin/rejected-pets");

// ACCEPT PET
export const acceptPet = (id) =>
  api.put(`/api/Admin/approve-pet/${id}`);

// REJECT PET
export const rejectPet = (id) =>
  api.put(`/api/Admin/reject-pet/${id}`);

// ======================================================
export const getAdminDashboard  = () =>
  api.get(`/api/Admin/dashboard`);

