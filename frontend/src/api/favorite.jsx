import { api } from "./axios";
export const addFavoritePet = (petId) =>
  api.post(`/api/Favorites/add-to-favorite/${petId}`);

export const removeFavoritePet = (petId) =>
  api.delete(`/api/Favorites/${petId}`);


export const getFavoritePets = () =>
  api.get(`/api/Favorites`);