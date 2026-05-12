import { api } from "./axios";

// ADD PET
export const addPet = (data) =>
  api.post("/api/Pets", data);

// GET MY PETS
export const getMyPets = () =>
  api.get("/api/Pets/owner/my-pets");

// DELETE PET
export const deletePet = (id) =>
  api.delete(`/api/Pets/${id}`);
// get pet with id number 

export const getPet = (id) =>
  api.get(`/api/Pets/details/${id}`);


// accept adoption
export const acceptAdoption = (requestId) =>
  api.put(`/api/Adoption/Accept-adoption-request/${requestId}`);
// reject adoption
export const rejectAdoption = (requestId) =>
  api.put(`/api/Adoption/Reject-adoption-request/${requestId}`);
// get all requests
export const getPendingAdoptions = () =>
  api.get(`/api/Adoption/owner-requests`);


