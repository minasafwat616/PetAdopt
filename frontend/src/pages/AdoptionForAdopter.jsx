import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// =========================
// API FUNCTION
// =========================
import { getAdopterRequests } from "../api/adopter";

// =========================
// TABS
// =========================
const TABS = [
  "Pending",
  "Approved",
  "Rejected",
];

export default function MyAdoptionsPage() {

  const navigate = useNavigate();

  // =========================
  // STATES
  // =========================
  const [activeTab, setActiveTab] =
    useState("Pending");

  const [adoptions, setAdoptions] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  // =========================
  // FETCH ADOPTIONS
  // =========================
  useEffect(() => {

    const fetchAdoptions =
      async () => {

        try {

          setLoading(true);

          const response =
            await getAdopterRequests({
              status: activeTab,
            });

          const data =
            Array.isArray(
              response?.data?.data
            )
              ? response.data.data
              : [];

          setAdoptions(data);

        } catch (err) {

          console.log(
            err.response?.data ||
            err.message
          );

          setAdoptions([]);

        } finally {

          setLoading(false);
        }
      };

    fetchAdoptions();

  }, [activeTab]);

  // =========================
  // FORMAT DATE
  // =========================
  const formatDate = (date) => {

    if (!date) return "N/A";

    return new Date(
      date
    ).toLocaleString();
  };

  // =========================
  // STATUS STYLE
  // =========================
  const getStatusStyle = (
    status
  ) => {

    switch (
      status?.toLowerCase()
    ) {

      case "approved":
        return `
          bg-green-100
          text-green-700
          border-green-200
        `;

      case "rejected":
        return `
          bg-red-100
          text-red-700
          border-red-200
        `;

      default:
        return `
          bg-yellow-100
          text-yellow-700
          border-yellow-200
        `;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          My Adoption Requests
        </h1>

        <p className="text-gray-500 mt-1">
          Track all your adoption requests
        </p>

      </div>

      {/* TABS */}
      <div className="flex gap-3 mb-8">

        {TABS.map((tab) => (

          <button
            key={tab}
            onClick={() =>
              setActiveTab(tab)
            }
            className={`
              px-5
              py-2.5
              rounded-xl
              text-sm
              font-medium
              transition

              ${
                activeTab === tab
                  ? `
                    bg-blue-600
                    text-white
                  `
                  : `
                    bg-white
                    border
                    text-gray-700
                  `
              }
            `}
          >
            {tab}
          </button>

        ))}

      </div>

      {/* CONTENT */}
      {loading ? (

        <div className="text-center text-gray-500">
          Loading requests...
        </div>

      ) : adoptions.length === 0 ? (

        <div className="text-center text-gray-500">
          No requests found.
        </div>

      ) : (

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
          "
        >

          {adoptions.map((item) => (

            <div
              key={item.id}
              className="
                bg-white
                rounded-2xl
                shadow-md
                p-6
                hover:shadow-lg
                transition
              "
            >

              {/* HEADER CARD */}
              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-5
                "
              >

                <h2
                  className="
                    text-xl
                    font-bold
                    text-gray-800
                  "
                >
                  {item.petName ||
                    "Unknown Pet"}
                </h2>

                <span
                  className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    border

                    ${getStatusStyle(
                      item.status
                    )}
                  `}
                >
                  {item.status}
                </span>

              </div>

              {/* INFO */}
              <div
                className="
                  space-y-3
                  text-sm
                  text-gray-600
                "
              >

                <div className="flex justify-between">

                  <span className="font-medium">
                    Request ID
                  </span>

                  <span>
                    #{item.id}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="font-medium">
                    Pet ID
                  </span>

                  <span>
                    #{item.petId}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="font-medium">
                    Status
                  </span>

                  <span>
                    {item.status}
                  </span>

                </div>

                <div className="pt-3 border-t">

                  <p className="font-medium mb-1">
                    Requested At
                  </p>

                  <p className="text-gray-500">
                    {formatDate(
                      item.requestedAt
                    )}
                  </p>

                </div>

              </div>

              {/* ACTIONS */}
              <div className="mt-5 flex gap-3">

                {/* SHOW DETAILS */}
                <button
                  onClick={() =>
                    navigate(
                      `/pets/${item.petId}`
                    )
                  }
                  className="
                    flex-1
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-2.5
                    rounded-xl
                    font-medium
                    transition
                  "
                >
                  Show Details
                </button>

                {/* ADD REVIEW */}
                {item.status ===
                  "Approved" && (

                  <button
                    onClick={() =>
                      navigate(
                        `/addreview/${item.petId}`
                      )
                    }
                    className="
                      flex-1
                      bg-yellow-500
                      hover:bg-yellow-600
                      text-white
                      py-2.5
                      rounded-xl
                      font-medium
                      transition
                    "
                  >
                    Add Review
                  </button>

                )}

                {/* SHOW REVIEWS */}
                <button
                  onClick={() =>
                    navigate(
                      `/showreviews/${item.petId}`
                    )
                  }
                  className="
                    flex-1
                    bg-gray-800
                    hover:bg-black
                    text-white
                    py-2.5
                    rounded-xl
                    font-medium
                    transition
                  "
                >
                  Show Reviews
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}