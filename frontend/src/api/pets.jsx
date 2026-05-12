import { api } from "./axios";

export const getApprovedPets = () =>
  api.get("/api/Pets");

export const searchPets = ({ name, age }) =>
  api.get("/api/Pets/search", {
    params: {
      ...(name?.trim() && { SearchTerm: name }),  // ✅ SearchTerm مش name
      ...(age !== "" && age !== undefined && !isNaN(age) && { age: Number(age) }),
    },
  });
// =========================================
export const editPet = (id, data) =>
  api.put(`/api/Pets/${id}`, data);

export const getPetById = (id) =>
  api.get(`/api/Pets/details/${id}`);