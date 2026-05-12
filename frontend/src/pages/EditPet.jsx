import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { editPet, getPetById } from "../api/pets";

export default function EditPet() {

  const { id } = useParams();
  const navigate = useNavigate();

  // =========================
  // STATE
  // =========================
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [form, setForm] = useState({
    name: "",
    age: "",
    breed: "",
    gender: "Male",
    healthStatus: "",
    description: "",
    location: "",
  });

  const [images, setImages] = useState([]);

  // =========================
  // ERRORS
  // =========================
  const [errors, setErrors] = useState({});

  // =========================
  // FETCH PET DATA
  // =========================
  useEffect(() => {

    const fetchPet = async () => {

      try {

        setFetching(true);

        const res = await getPetById(id);

        const pet = res.data?.data;

        if (pet) {

          setForm({
            name: pet.name || "",
            age: pet.age || "",
            breed: pet.breed || "",
            gender: pet.gender || "Male",
            healthStatus: pet.healthStatus || "",
            description: pet.description || "",
            location: pet.location || "",
          });
        }

      } catch (err) {

        console.log(
          err.response?.data ||
          err.message
        );

      } finally {

        setFetching(false);
      }
    };

    fetchPet();

  }, [id]);

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (e) => {

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    // remove error instantly
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  // =========================
  // HANDLE IMAGES
  // =========================
  const handleImages = (e) => {

    const files = Array.from(
      e.target.files
    );

    setImages(files);
  };

  // =========================
  // VALIDATION
  // =========================
  const validateForm = () => {

    const newErrors = {};

    // NAME
    if (!form.name.trim()) {
      newErrors.name =
        "Pet name is required";
    }

    // AGE
    if (!form.age) {
      newErrors.age =
        "Age is required";
    } else if (form.age < 0) {
      newErrors.age =
        "Age cannot be negative";
    }

    // BREED
    if (!form.breed.trim()) {
      newErrors.breed =
        "Breed is required";
    }

    // HEALTH STATUS
    if (!form.healthStatus.trim()) {
      newErrors.healthStatus =
        "Health status is required";
    }

    // DESCRIPTION
    if (
      !form.description.trim()
    ) {
      newErrors.description =
        "Description is required";
    } else if (
      form.description.length < 10
    ) {
      newErrors.description =
        "Description must be at least 10 characters";
    }

    // LOCATION
    if (!form.location.trim()) {
      newErrors.location =
        "Location is required";
    }

    setErrors(newErrors);

    return Object.keys(
      newErrors
    ).length === 0;
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATE FIRST
    const isValid =
      validateForm();

    if (!isValid) return;

    try {

      setLoading(true);

      const formData =
        new FormData();

      formData.append(
        "Name",
        form.name
      );

      formData.append(
        "Age",
        form.age
      );

      formData.append(
        "Breed",
        form.breed
      );

      formData.append(
        "Gender",
        form.gender
      );

      formData.append(
        "HealthStatus",
        form.healthStatus
      );

      formData.append(
        "Description",
        form.description
      );

      formData.append(
        "Location",
        form.location
      );

      // IMAGES
      images.forEach((img) => {
        formData.append(
          "NewImages",
          img
        );
      });

      await editPet(
        id,
        formData
      );

      navigate("/petslist");

    } catch (err) {

      console.log(
        err.response?.data ||
        err.message
      );

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // LOADING
  // =========================
  if (fetching) {

    return (
      <div
        className="
          min-h-screen
          flex
          items-center
          justify-center
          text-lg
          font-semibold
        "
      >
        Loading pet data...
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-gray-100
        flex
        items-center
        justify-center
        p-6
      "
    >

      <div
        className="
          w-full
          max-w-2xl
          bg-white
          rounded-3xl
          shadow-xl
          p-8
        "
      >

        {/* HEADER */}
        <div className="mb-8">

          <h1
            className="
              text-3xl
              font-bold
              text-gray-800
            "
          >
            Edit Pet
          </h1>

          <p className="text-gray-500 mt-2">
            Update your pet information
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* NAME */}
          <div>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Pet Name"
              className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name}
              </p>
            )}

          </div>

          {/* AGE */}
          <div>

            <input
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              placeholder="Age"
              className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            {errors.age && (
              <p className="text-red-500 text-sm mt-1">
                {errors.age}
              </p>
            )}

          </div>

          {/* BREED */}
          <div>

            <input
              name="breed"
              value={form.breed}
              onChange={handleChange}
              placeholder="Breed"
              className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            {errors.breed && (
              <p className="text-red-500 text-sm mt-1">
                {errors.breed}
              </p>
            )}

          </div>

          {/* GENDER */}
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="
              w-full
              border
              p-3
              rounded-xl
              outline-none
              focus:ring-2
              focus:ring-blue-500
            "
          >
            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>
          </select>

          {/* HEALTH STATUS */}
          <div>

            <input
              name="healthStatus"
              value={form.healthStatus}
              onChange={handleChange}
              placeholder="Health Status"
              className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            {errors.healthStatus && (
              <p className="text-red-500 text-sm mt-1">
                {errors.healthStatus}
              </p>
            )}

          </div>

          {/* DESCRIPTION */}
          <div>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              rows={4}
              className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description}
              </p>
            )}

          </div>

          {/* LOCATION */}
          <div>

            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Location"
              className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            {errors.location && (
              <p className="text-red-500 text-sm mt-1">
                {errors.location}
              </p>
            )}

          </div>

          {/* IMAGES */}
          <div>

            <input
              type="file"
              multiple
              onChange={handleImages}
              className="w-full"
            />

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-3
              rounded-xl
              font-semibold
              transition
              disabled:opacity-50
            "
          >
            {loading
              ? "Saving Changes..."
              : "Save Changes"}
          </button>

        </form>

      </div>

    </div>
  );
}