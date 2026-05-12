import { api } from "./axios";
// post review
export const postReview = (data) =>
  api.post("/api/Reviews",data);
// get review
export const getReview = (petId) =>
  api.get(`/api/Reviews/pet/${petId}`);
// delete review
export const deleteReview = (id) =>
  api.delete(`/api/Reviews/${id}`);
// update review
export const updateReview = (id,data) =>
  api.put(`/api/Reviews/${id}`,data);
// ====================================================

export const getOwnerReviews = () =>
  api.get(`/api/Reviews/owner`);