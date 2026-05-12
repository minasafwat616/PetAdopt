import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import {
  startSignalRConnection,
} from "../../realtime/signalr";
import { login } from "../../api/auth";
import { toast } from "react-hot-toast";

export default function LoginPage() {

  const navigate = useNavigate();

  // =========================
  // STATES
  // =========================
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState(null);

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    // remove error while typing
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  // =========================
  // VALIDATION
  // =========================
  const validateForm = () => {

    const newErrors = {};

    // EMAIL
    if (!form.email.trim()) {

      newErrors.email =
        "Email is required";

    } else if (
      !form.email.includes("@")
    ) {

      newErrors.email =
        "Email must contain @";
    }

    // PASSWORD
    if (!form.password.trim()) {

      newErrors.password =
        "Password is required";

    } else if (
      form.password.length < 6
    ) {

      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors).length === 0
    );
  };

  // =========================
  // HANDLE LOGIN
  // =========================
  const handleLogin = async (e) => {

    e.preventDefault();

    setResult(null);

    // frontend validation
    const isValid =
      validateForm();

    if (!isValid) return;

    try {

      setLoading(true);

      const formData =
        new FormData();

      formData.append(
        "Email",
        form.email
      );

      formData.append(
        "Password",
        form.password
      );

      const res =
        await login(formData);

      const status =
        res.data?.data?.status;

      const role =
        res.data?.data?.role;
          await startSignalRConnection(
          (message) => {
            toast.success(message);
          }
        );
      setResult({
        success: true,
        message:
          "Login successful!",
      });

      // =========================
      // PENDING / REJECTED
      // =========================
      if (
        status ===
          "PendingApproval" ||
        status === "Rejected"
      ) {

        navigate(
          "/waiting-approval",
          {
            state: { status },
          }
        );

        return;
      }

      // =========================
      // REDIRECT BASED ON ROLE
      // =========================
      if (role === "Admin") {

        navigate("/admin");

      } else if (
        role === "Owner"
      ) {

        navigate("/owner");

      } else {

        navigate("/");
      }

    } catch (err) {

      console.log(
        "LOGIN ERROR:",
        err.response?.data ||
        err.message
      );

      const responseData =
        err.response?.data;

      // =========================
      // BACKEND MESSAGE
      // =========================
      const backendMessage =
        responseData?.Message ||
        responseData?.message;

      setResult({
        success: false,
        message:
          backendMessage ||
          "Login failed",
      });

    } finally {

      setLoading(false);
    }
  };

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

        {/* HEADER */}
        <div className="mb-8 text-center">

          <h1
            className="
              text-3xl
              font-bold
              text-gray-800
            "
          >
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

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
              type="text"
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
                    ? `
                      border-red-500
                      focus:ring-2
                      focus:ring-red-200
                    `
                    : `
                      focus:border-blue-500
                      focus:ring-2
                      focus:ring-blue-200
                    `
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
                      ? `
                        border-red-500
                        focus:ring-2
                        focus:ring-red-200
                      `
                      : `
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-200
                      `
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
                  right-3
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

          {/* BACKEND RESULT */}
          {result && (

            <div
              className={`
                rounded-xl
                px-4
                py-3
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

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              disabled:opacity-70
              text-white
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>

        </form>

        {/* REGISTER */}
        <p
          className="
            text-center
            text-sm
            text-gray-600
            mt-6
          "
        >
          Don't have an account?{" "}

          <Link
            to="/register"
            className="
              text-blue-600
              hover:underline
              font-medium
            "
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}