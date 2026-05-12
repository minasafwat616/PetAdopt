import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { postReview } from "../api/review";

export default function AddReviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    rating: 0,
    comment: "",
  });

  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleCommentChange = (e) => {
    setForm((prev) => ({
      ...prev,
      comment: e.target.value,
    }));
  };

  // =========================
  // STAR CLICK
  // =========================
  const handleRating = (value) => {
    setForm((prev) => ({
      ...prev,
      rating: value,
    }));
  };

  // =========================
  // ERROR PARSER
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
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const formData = new FormData();
      formData.append("PetId", id);
      formData.append("Rating", form.rating);
      formData.append("Comment", form.comment?.trim());

      await postReview(formData);

      navigate(`/showreviews/${id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-xl rounded-3xl shadow-lg p-6">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Add Review
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ⭐ RATING STARS */}
          <div className="text-center">
            <p className="mb-2 text-gray-600 font-medium">
              Your Rating
            </p>

            <div className="flex justify-center gap-2 text-3xl cursor-pointer">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => handleRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  className={
                    (hover || form.rating) >= star
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* COMMENT */}
          <textarea
            name="comment"
            rows="4"
            value={form.comment}
            onChange={handleCommentChange}
            placeholder="Write your review..."
            className="w-full border rounded-xl p-3 outline-none resize-none focus:ring-2 focus:ring-blue-200"
            required
          />

          {/* BUTTON */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>

          {/* ❌ ERROR UNDER COMPONENTS */}
          {error && (
            <p className="text-center text-red-600 font-medium mt-3">
              {error}
            </p>
          )}

        </form>

      </div>

    </div>
  );
}