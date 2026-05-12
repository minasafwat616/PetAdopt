import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Eye, EyeOff } from "lucide-react";

import { register } from "../../api/auth";

export default function RegisterPage() {

  const navigate = useNavigate();

  // =========================
  // STATES
  // =========================
  const [loading, setLoading] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [result, setResult] =
    useState(null);

  const [errors, setErrors] =
    useState({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  // =========================
  // HANDLE INPUT CHANGE
  // =========================
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    // remove error while typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // =========================
  // VALIDATION
  // =========================
  const validateForm = () => {

    const newErrors = {};

    // NAME
    if (!form.name.trim()) {
      newErrors.name =
        "Name is required";
    } else if (form.name.length < 3) {
      newErrors.name =
        "Name must be at least 3 characters";
    }

    // EMAIL
    if (!form.email.trim()) {
      newErrors.email =
        "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email =
        "Invalid email format";
    }

    // PASSWORD
    if (!form.password) {
      newErrors.password =
        "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    // ROLE
    if (!form.role) {
      newErrors.role =
        "Please select a role";
    }

    setErrors(newErrors);

    return Object.keys(newErrors)
      .length === 0;
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    setResult(null);

    // VALIDATE FIRST
    if (!validateForm()) {
      return;
    }

    try {

      setLoading(true);

      // =========================
      // FORM DATA
      // =========================
      const formData =
        new FormData();

      formData.append(
        "FullName",
        form.name
      );

      formData.append(
        "Email",
        form.email
      );

      formData.append(
        "Password",
        form.password
      );

      formData.append(
        "Role",
        form.role
      );

      const res =
        await register(formData);

      console.log(
        "REGISTER RESPONSE:",
        res.data
      );

      setResult({
        success: true,
        message:
          "Account created successfully!",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {

      console.log(
        "REGISTER ERROR:",
        err.response?.data
      );

      let message =
        "Register failed";

      if (
        err.response?.data?.errors
      ) {

        message = Object.values(
          err.response.data.errors
        )
          .flat()
          .join(", ");
      }

      setResult({
        success: false,
        message,
      });

    } finally {

      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gray-100
        px-4
      "
    >

      <div
        className="
          w-full
          max-w-md
          bg-white
          rounded-3xl
          shadow-xl
          p-8
        "
      >

        {/* TITLE */}
        <div className="mb-8 text-center">

          <h2
            className="
              text-3xl
              font-bold
              text-gray-800
            "
          >
            Create Account
          </h2>

          <p className="text-gray-500 mt-2">
            Join Pet Adopt today
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* NAME */}
          <div>

            <label
              className="
                block
                text-sm
                font-medium
                mb-2
                text-gray-700
              "
            >
              Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={`
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                transition

                ${
                  errors.name
                    ? "border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }
              `}
            />

            {errors.name && (
              <p
                className="
                  text-red-500
                  text-sm
                  mt-1
                "
              >
                {errors.name}
              </p>
            )}

          </div>

          {/* EMAIL */}
          <div>

            <label
              className="
                block
                text-sm
                font-medium
                mb-2
                text-gray-700
              "
            >
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                transition

                ${
                  errors.email
                    ? "border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }
              `}
            />

            {errors.email && (
              <p
                className="
                  text-red-500
                  text-sm
                  mt-1
                "
              >
                {errors.email}
              </p>
            )}

          </div>

          {/* PASSWORD */}
          <div>

            <label
              className="
                block
                text-sm
                font-medium
                mb-2
                text-gray-700
              "
            >
              Password
            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`
                  w-full
                  border
                  rounded-xl
                  px-4
                  py-3
                  pr-12
                  outline-none
                  transition

                  ${
                    errors.password
                      ? "border-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }
                `}
              />

              {/* SHOW PASSWORD */}
              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-500
                "
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>

            {errors.password && (
              <p
                className="
                  text-red-500
                  text-sm
                  mt-1
                "
              >
                {errors.password}
              </p>
            )}

          </div>

          {/* ROLE */}
          <div>

            <label
              className="
                block
                text-sm
                font-medium
                mb-2
                text-gray-700
              "
            >
              Role
            </label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className={`
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                transition

                ${
                  errors.role
                    ? "border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }
              `}
            >
              <option value="">
                Select your role
              </option>

              <option value="Adopter">
                Adopter
              </option>

              <option value="Owner">
                Owner
              </option>

            </select>

            {errors.role && (
              <p
                className="
                  text-red-500
                  text-sm
                  mt-1
                "
              >
                {errors.role}
              </p>
            )}

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              disabled:bg-blue-400
              text-white
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            {loading
              ? "Creating..."
              : "Register"}
          </button>

        </form>

        {/* RESULT */}
        {result && (

          <div
            className={`
              mt-5
              text-center
              p-3
              rounded-xl
              text-sm
              font-medium

              ${
                result.success
                  ? `
                    bg-green-100
                    text-green-700
                  `
                  : `
                    bg-red-100
                    text-red-700
                  `
              }
            `}
          >
            {result.message}
          </div>

        )}

      </div>

    </div>
  );
}