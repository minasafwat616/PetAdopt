import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getFavoritePets,
  removeFavoritePet,
} from "../../api/favorite";

export default function FavoritesPage() {

  // =========================
  // STATE
  // =========================
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const FAVORITES_KEY = "favoritePets";

  // =========================
  // FETCH FAVORITES
  // =========================
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoading(true);

        const res = await getFavoritePets();

        const data = Array.isArray(res?.data?.data)
          ? res.data.data
          : [];

        setFavorites(data);

      } catch (err) {
        console.log(err.response?.data || err.message);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  // =========================
  // REMOVE FAVORITE
  // =========================
  const handleRemove = async (favoriteId, petId) => {

  if (!petId) return;

  try {

    // API expects petId (not favoriteId)
    await removeFavoritePet(petId);

    // remove from UI
    setFavorites((prev) =>
      prev.filter((item) => item.id !== favoriteId)
    );

    // remove from localStorage
    const storedFavorites =
      JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];

    const updatedFavorites = storedFavorites.filter(
      (id) => id !== petId
    );

    localStorage.setItem(
      FAVORITES_KEY,
      JSON.stringify(updatedFavorites)
    );

  } catch (err) {
    console.log(err.response?.data || err.message);
  }
};
  // =========================
  // LOADING STATE
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  // =========================
  // EMPTY STATE
  // =========================
  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          My Favorite Pets
        </h1>
        <p className="text-gray-500">
          No favorite pets yet.
        </p>
      </div>
    );
  }

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        My Favorite Pets
      </h1>

      {/* LIST */}
      <div className="space-y-4">

        {favorites.map((fav) => {

          const pet = fav?.pet;

          return (
            <div
              key={fav?.id}
              className="
                bg-white
                rounded-xl
                shadow-sm
                hover:shadow-md
                transition
                p-4
                flex
                items-center
                justify-between
                gap-4
              "
            >

              {/* LEFT SIDE */}
              <div className="flex items-center gap-4">

                <div>

                  <h2 className="font-bold text-gray-800">
                    {pet?.name || "Unknown Pet"}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {pet?.breed || "N/A"} • {pet?.gender || "Unknown"}
                  </p>

                  <p className="text-sm text-gray-500">
                    {pet?.location || "Unknown"}
                  </p>

                </div>

              </div>

              {/* ACTIONS */}
              <div className="flex gap-2">

                <Link
                  to={`/pets/${pet?.id}`}
                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-4
                    py-2
                    rounded-lg
                    text-sm
                    transition
                  "
                >
                  Details
                </Link>

                <button
                  onClick={() =>
                    handleRemove(fav?.id, pet?.id)
                  }
                  className="
                    bg-red-500
                    hover:bg-red-600
                    text-white
                    px-4
                    py-2
                    rounded-lg
                    text-sm
                    transition
                  "
                >
                  Unfavorite
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}