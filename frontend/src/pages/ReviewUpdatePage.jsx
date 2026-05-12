import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { updateReview } from "../api/review";

export default function UpdateReviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const existingReview = location.state || {};

  // =========================
  // STATE
  // =========================
  const [form, setForm] = useState({
    rating: existingReview.rating || 0,
    comment: existingReview.comment || "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // ERROR HANDLER
  // =========================
  const getErrorMessage = (err) =>
    err.response?.data?.Message ||
    err.response?.data?.message ||
    err.message ||
    "Something went wrong";

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // =========================
  // STAR RATING UI
  // =========================
  const handleStarClick = (value) => {
    setForm((prev) => ({
      ...prev,
      rating: value,
    }));
  };

  // =========================
  // SUBMIT (FORMDATA)
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const formData = new FormData();
      formData.append("Rating", form.rating);
      formData.append("Comment", form.comment?.trim());

      await updateReview(id, formData);

      navigate(`/showreviews/${id}`);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl p-8">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Update Review
        </h1>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ⭐ RATING (UNIFIED UI) */}
<div>
  <label className="block mb-3 font-medium text-gray-700 text-center">
    Rating
  </label>

  <div className="flex justify-center gap-2">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        onClick={() => handleStarClick(star)}
        className="text-4xl transition transform hover:scale-110"
      >
        {form.rating >= star ? "⭐" : "☆"}
      </button>
    ))}
  </div>

  <p className="text-center text-sm text-gray-500 mt-2">
    {form.rating || 0}/5
  </p>
</div>
          {/* COMMENT */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Comment
            </label>

            <textarea
              name="comment"
              rows="4"
              value={form.comment}
              onChange={handleChange}
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-200"
              required
            />
          </div>

          {/* ERROR (UNDER COMPONENTS) */}
          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition disabled:opacity-60"
          >
            {submitting ? "Updating..." : "Update Review"}
          </button>

        </form>

      </div>

    </div>
  );
}