import { useEffect, useState } from "react";
import { getOwnerReviews } from "../api/review";
import { useNavigate } from "react-router-dom";

export default function OwnerReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // =========================
  // FETCH OWNER REVIEWS
  // =========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await getOwnerReviews();

        // API returns array مباشرة
        setReviews(res.data || []);
      } catch (err) {
        setError(
          err.response?.data?.Message ||
          err.message ||
          "Failed to load reviews"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Owner Reviews Dashboard
        </h1>
        <p className="text-gray-500">
          All reviews across your pets
        </p>
      </div>

      {/* ERROR */}
      {error && (
        <div className="mb-6 bg-red-100 text-red-700 px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <p className="text-gray-500 text-center">
          Loading reviews...
        </p>
      ) : reviews.length === 0 ? (
        <p className="text-gray-500 text-center">
          No reviews found
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl shadow-md p-6 hover:shadow-lg transition"
            >

              {/* REVIEWER */}
              <div className="mb-3">
                <h2 className="text-lg font-bold text-gray-800">
                  {review.reviewerName}
                </h2>
              </div>

              {/* RATING */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-yellow-500 text-xl">⭐</span>
                <span className="font-bold text-gray-800">
                  {review.rating}/5
                </span>
              </div>

              {/* COMMENT */}
              <p className="text-gray-600 mb-5 break-words">
                {review.comment}
              </p>

              {/* VIEW PET ONLY */}
              <button
                onClick={() =>
                  navigate(`/pets/${review.petId}`)
                }
                className="
                  w-full
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-3
                  rounded-2xl
                  font-medium
                  transition
                "
              >
                View Pet
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}