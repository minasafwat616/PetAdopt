import { useState, useRef } from "react";
import { addPet } from "../api/owner";

export default function PetsDashboard() {

  // =========================
  // STATES
  // =========================
  const [loading, setLoading] =
    useState(false);

  const [pets, setPets] =
    useState([]);

  const [errors, setErrors] =
    useState({});

  const fileInputRef =
    useRef(null);

  const [formData, setFormData] =
    useState({
      name: "",
      age: "",
      breed: "",
      gender: "",
      healthStatus: "",
      description: "",
      location: "",
      images: [],
    });

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (e) => {

    const {
      name,
      value,
      files,
    } = e.target;

    // remove error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    if (name === "images") {

      setFormData((prev) => ({
        ...prev,
        images: Array.from(files),
      }));

    } else {

      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // =========================
  // RESET FORM
  // =========================
  const resetForm = () => {

    setFormData({
      name: "",
      age: "",
      breed: "",
      gender: "",
      healthStatus: "",
      description: "",
      location: "",
      images: [],
    });

    setErrors({});

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =========================
  // HANDLE BACKEND ERRORS
  // =========================
  const handleBackendErrors = (
    backendErrors
  ) => {

    const formattedErrors = {};

    Object.keys(
      backendErrors
    ).forEach((key) => {

      // convert backend key
      // Breed -> breed
      const lowerKey =
        key.charAt(0)
          .toLowerCase() +
        key.slice(1);

      // take only index 0
      formattedErrors[lowerKey] =
        backendErrors[key][0];
    });

    setErrors(formattedErrors);
  };

  // =========================
  // ADD PET
  // =========================
  const handleAddPet = async (
    e
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      setErrors({});

      const data =
        new FormData();

      data.append(
        "Name",
        formData.name
      );

      data.append(
        "Age",
        Number(formData.age)
      );

      data.append(
        "Breed",
        formData.breed
      );

      data.append(
        "Gender",
        formData.gender
      );

      data.append(
        "HealthStatus",
        formData.healthStatus
      );

      data.append(
        "Description",
        formData.description
      );

      data.append(
        "Location",
        formData.location
      );

      // MULTIPLE IMAGES
      if (
        formData.images.length > 0
      ) {

        formData.images.forEach(
          (file) => {
            data.append(
              "Images",
              file
            );
          }
        );
      }

      const res =
        await addPet(data);

      const createdPet =
        res.data?.data;

      if (createdPet) {

        setPets((prev) => [
          ...prev,
          createdPet,
        ]);
      }

      resetForm();

      console.log(
        "Pet Added Successfully"
      );

    } catch (err) {

      console.log(
        "Add Pet Error:",
        err.response?.data ||
        err.message
      );

      // =========================
      // BACKEND VALIDATION
      // =========================
      const backendErrors =
        err.response?.data?.errors;

      if (backendErrors) {

        handleBackendErrors(
          backendErrors
        );
      }

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">
        Pets Dashboard
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleAddPet}
        className="
          bg-white
          p-6
          rounded-2xl
          shadow-md
          grid
          grid-cols-1
          md:grid-cols-2
          gap-4
          mb-8
        "
      >

        {/* NAME */}
        <div>
          <input
            type="text"
            name="name"
            placeholder="Pet Name"
            value={formData.name}
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.name
                  ? "border-red-500"
                  : ""
              }
            `}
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
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.age
                  ? "border-red-500"
                  : ""
              }
            `}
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
            type="text"
            name="breed"
            placeholder="Breed"
            value={formData.breed}
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.breed
                  ? "border-red-500"
                  : ""
              }
            `}
          />

          {errors.breed && (
            <p className="text-red-500 text-sm mt-1">
              {errors.breed}
            </p>
          )}
        </div>

        {/* GENDER */}
        <div>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.gender
                  ? "border-red-500"
                  : ""
              }
            `}
          >
            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>
          </select>

          {errors.gender && (
            <p className="text-red-500 text-sm mt-1">
              {errors.gender}
            </p>
          )}
        </div>

        {/* HEALTH STATUS */}
        <div>
          <input
            type="text"
            name="healthStatus"
            placeholder="Health Status"
            value={
              formData.healthStatus
            }
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.healthStatus
                  ? "border-red-500"
                  : ""
              }
            `}
          />

          {errors.healthStatus && (
            <p className="text-red-500 text-sm mt-1">
              {
                errors.healthStatus
              }
            </p>
          )}
        </div>

        {/* LOCATION */}
        <div>
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.location
                  ? "border-red-500"
                  : ""
              }
            `}
          />

          {errors.location && (
            <p className="text-red-500 text-sm mt-1">
              {errors.location}
            </p>
          )}
        </div>

        {/* IMAGES */}
        <div className="md:col-span-2">

          <input
            ref={fileInputRef}
            type="file"
            name="images"
            accept="image/*"
            multiple
            onChange={handleChange}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.images
                  ? "border-red-500"
                  : ""
              }
            `}
          />

          {errors.images && (
            <p className="text-red-500 text-sm mt-1">
              {errors.images}
            </p>
          )}

        </div>

        {/* DESCRIPTION */}
        <div className="md:col-span-2">

          <textarea
            name="description"
            placeholder="Description"
            value={
              formData.description
            }
            onChange={handleChange}
            rows={4}
            className={`
              w-full
              border
              rounded-lg
              px-3
              py-2

              ${
                errors.description
                  ? "border-red-500"
                  : ""
              }
            `}
          />

          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {
                errors.description
              }
            </p>
          )}

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="
            bg-blue-600
            text-white
            py-3
            rounded-xl
            hover:bg-blue-700
            md:col-span-2
            disabled:opacity-50
            font-semibold
            transition
          "
        >
          {loading
            ? "Adding..."
            : "Add Pet"}
        </button>

      </form>

    </div>
  );
}