import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  getReview,
  deleteReview,
} from "../api/review";

export default function ShowReviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // ERROR HANDLER
  // =========================
  const getErrorMessage = (err) => {
    return (
      err.response?.data?.Message ||
      err.response?.data?.message ||
      err.message ||
      "Something went wrong"
    );
  };

  // =========================
  // FETCH
  // =========================
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await getReview(id);

        setReviews(res.data || []);
      } catch (err) {
        setError(getErrorMessage(err));
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [id]);

  // =========================
  // DELETE
  // =========================
  const handleDeleteReview = async (reviewId) => {
    try {
      setError("");
      await deleteReview(reviewId);

      setReviews((prev) =>
        prev.filter((r) => r.id !== reviewId)
      );
      navigate("/adoption")
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

      <div className="w-full max-w-3xl">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Pet Reviews
          </h1>
          <p className="text-gray-500 mt-2">
            Single Review View
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 bg-red-100 border border-red-200 text-red-700 px-5 py-4 rounded-2xl text-center">
            {error}
          </div>
        )}

        {/* LOADING */}
        {loading ? (
          <div className="text-center text-gray-500">
            Loading...
          </div>
        ) : reviews.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md p-10 text-center">
            <p className="text-gray-500 text-lg">
              No reviews found.
            </p>
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl shadow-xl p-10"
            >

              {/* USER */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {review.reviewerName || "Unknown User"}
                </h2>
              </div>

              {/* RATING */}
              <div className="flex justify-center items-center gap-2 mb-6">
                <span className="text-3xl">⭐</span>
                <span className="text-2xl font-bold text-yellow-500">
                  {review.rating}/5
                </span>
              </div>

              {/* COMMENT */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-center">
                <p className="text-gray-700 text-lg leading-relaxed">
                  {review.comment || "No comment"}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-4 justify-center">

                <button
                  onClick={() =>
                    navigate(`/updatereview/${review.id}`)
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-medium transition"
                >
                  Update
                </button>

                <button
                  onClick={() =>
                    handleDeleteReview(review.id)
                  }
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl font-medium transition"
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}