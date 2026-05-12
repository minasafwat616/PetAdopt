import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getApprovedPets, searchPets } from "../../api/pets";
import { addFavoritePet, removeFavoritePet, getFavoritePets } from "../../api/favorite";

import SearchBar from "../../components/SearchBar";

// =========================
// FAVORITE BUTTON
// =========================
function FavoriteButton({ petId, isFavorite, onToggle }) {
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await onToggle(petId, isFavorite);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
        isFavorite ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
      }`}
    >
      {isFavorite ? "❤️ Fav" : "🤍 Fav"}
    </button>
  );
}

// =========================
// PET CARD
// =========================
function PetCard({ pet, isFavorite, onToggleFavorite }) {
  const imageUrl = pet.images?.length
    ? `http://localhost:8080${pet.images[0]}`
    : null;

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="h-56 bg-gray-200">
        {imageUrl ? (
          <img
            src={imageUrl}
            className="w-full h-full object-cover"
            alt={pet.name}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            No Image
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg">{pet.name}</h3>

        <div className="flex justify-between mt-4">
          <Link
            to={`/pets/${pet.id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Details
          </Link>

          <FavoriteButton
            petId={pet.id}
            isFavorite={isFavorite}
            onToggle={onToggleFavorite}
          />
        </div>
      </div>
    </div>
  );
}

// =========================
// HOME PAGE
// =========================
export default function HomePage() {
  const [pets, setPets] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchAge, setSearchAge] = useState("");

  // Fetch pets whenever search filters change
  useEffect(() => {
    const fetchPets = async () => {
      setLoading(true);
      try {
        const hasSearch = searchTerm.trim() !== "" || searchAge !== "";

        const res = hasSearch
          ? await searchPets({
              name: searchTerm || undefined,
              age: searchAge !== "" ? Number(searchAge) : undefined,
            })
          : await getApprovedPets();

        const petsData = res?.data?.data?.items ?? res?.data?.data ?? [];
        setPets(petsData);
      } catch (err) {
        console.error("Failed to fetch pets:", err?.response?.data || err.message);
        setPets([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, [searchTerm, searchAge]);

  // Load favorite pet IDs on mount
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const res = await getFavoritePets();
        const data = res?.data?.data ?? [];
        setFavoriteIds(new Set(data.map((f) => f.pet?.id)));
      } catch (err) {
        console.error("Failed to load favorites:", err);
      }
    };

    loadFavorites();
  }, []);

  // Toggle favorite (add or remove)
  const handleToggleFavorite = async (petId, currentlyFavorite) => {
    try {
      if (currentlyFavorite) {
        await removeFavoritePet(petId);
        setFavoriteIds((prev) => {
          const copy = new Set(prev);
          copy.delete(petId);
          return copy;
        });
      } else {
        await addFavoritePet(petId);
        setFavoriteIds((prev) => new Set(prev).add(petId));
      }
    } catch (err) {
      console.error("Failed to toggle favorite:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HERO */}
      <div className="bg-white rounded-3xl shadow p-10 mb-10 text-center">
        <h1 className="text-4xl font-bold mb-3">Find Your Perfect Pet</h1>
        <p className="text-gray-600">Search and adopt pets easily</p>
      </div>

      {/* SEARCH */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by name or breed..."
        />
        <SearchBar
          type="number"
          value={searchAge}
          onChange={setSearchAge}
          placeholder="Search by age..."
        />
      </div>

      {/* PET GRID */}
      {loading ? (
        <p>Loading...</p>
      ) : pets.length === 0 ? (
        <p>No pets found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <PetCard
              key={pet.id}
              pet={pet}
              isFavorite={favoriteIds.has(pet.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
