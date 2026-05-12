import { useState } from "react";

export default function FavoriteButton({
  petId,
  isFavorite: initialFavorite = false,
  onToggle,
}) {

  const [isFavorite, setIsFavorite] =
    useState(initialFavorite);

  // =========================
  // TOGGLE FAVORITE
  // =========================
  const handleToggle = async () => {
    try {

      const newState = !isFavorite;
      setIsFavorite(newState);

      // optional API hook (you will connect later)
      if (onToggle) {
        await onToggle(petId, newState);
      }

    } catch (err) {
      console.log(err);

      // rollback on error
      setIsFavorite((prev) => !prev);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`
        px-3
        py-2
        rounded-xl
        font-medium
        transition
        flex
        items-center
        gap-2
        ${
          isFavorite
            ? "bg-red-500 text-white"
            : "bg-gray-200 text-gray-700"
        }
      `}
    >

      {/* ICON */}
      <span>
        {isFavorite ? "❤️" : "🤍"}
      </span>

      {/* TEXT */}
      <span>
        {isFavorite ? "Favorited" : "Favorite"}
      </span>

    </button>
  );
}