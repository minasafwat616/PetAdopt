import { api } from "./axios";
// adopter press adoption
export const requestAdoption = (petId) =>
  api.post(`/api/Adoption/request-pet-for-adoption/${petId}`);
// get pendding , accepted and rejected
export const getAdopterRequests = (params) =>
  api.get(
    "/api/Adoption/adopter-requests",
    {
      params,
    }
  );

