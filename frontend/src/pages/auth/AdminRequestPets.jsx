import { useEffect, useState } from "react";

import {
  getPendingPets,
  acceptPet,
  rejectPet,
  getAcceptPet,
  getRejectPet,
} from "../../api/admin";

const TABS = [
  "Pending",
  "Approved",
  "Rejected",
];

export default function RequestPets() {
  const [requests, setRequests] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // ACTIVE TAB
  // =========================
  const [activeTab, setActiveTab] =
    useState("Pending");

  // =========================
  // FETCH REQUESTS
  // =========================
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        let res;

        // =========================
        // PENDING
        // =========================
        if (activeTab === "Pending") {
          res = await getPendingPets();
        }

        // =========================
        // APPROVED
        // =========================
        else if (
          activeTab === "Approved"
        ) {
          res = await getAcceptPet();
        }

        // =========================
        // REJECTED
        // =========================
        else if (
          activeTab === "Rejected"
        ) {
          res = await getRejectPet();
        }

        console.log(
          `${activeTab} PETS:`,
          res.data?.data
        );

        setRequests(
          res.data?.data || []
        );
      } catch (err) {
        console.log(
          err.response?.data ||
            err.message
        );

        setRequests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  // =========================
  // UPDATE STATUS
  // =========================
  const updateRequestStatus = (
    id,
    newStatus
  ) => {
    setRequests((prev) =>
      prev.map((request) => {
        if (request.id === id) {
          return {
            ...request,
            status: newStatus,
          };
        }

        return request;
      })
    );
  };

  // =========================
  // ACCEPT
  // =========================
  const handleAccept = async (id) => {
    try {
      await acceptPet(id);

      updateRequestStatus(
        id,
        "Approved"
      );

      // remove from pending list instantly
      setRequests((prev) =>
        prev.filter(
          (request) =>
            request.id !== id
        )
      );
    } catch (err) {
      console.log(
        err.response?.data ||
          err.message
      );
    }
  };

  // =========================
  // REJECT
  // =========================
  const handleReject = async (id) => {
    try {
      await rejectPet(id);

      updateRequestStatus(
        id,
        "Rejected"
      );

      // remove from pending list instantly
      setRequests((prev) =>
        prev.filter(
          (request) =>
            request.id !== id
        )
      );
    } catch (err) {
      console.log(
        err.response?.data ||
          err.message
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6">
        Pet Requests
      </h1>

      {/* =========================
          TABS
      ========================= */}
      <div className="flex gap-3 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() =>
              setActiveTab(tab)
            }
            className={`
              px-4
              py-2
              rounded-lg
              text-sm
              font-medium
              transition
              border

              ${
                activeTab === tab
                  ? "bg-black text-white"
                  : "bg-white text-gray-700"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* =========================
          CONTENT
      ========================= */}
      {loading ? (
        <p>Loading requests...</p>
      ) : requests.length === 0 ? (
        <p className="text-gray-500">
          No requests found.
        </p>
      ) : (
        <div className="grid gap-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="
                bg-white
                rounded-2xl
                shadow-md
                p-4
                flex
                justify-between
                items-center
              "
            >
              {/* INFO */}
              <div>
                <h2 className="text-lg font-bold">
                  {req.name}
                </h2>

                <p className="text-gray-500">
                  Breed: {req.breed}
                </p>

                <p className="text-gray-500">
                  Age: {req.age}
                </p>

                <p className="mt-1 text-sm">
                  Status:

                  <span className="font-semibold ml-1">
                    {req.status}
                  </span>
                </p>
              </div>

              {/* =========================
                  ACTIONS
              ========================= */}
              {activeTab ===
                "Pending" && (
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      handleAccept(
                        req.id
                      )
                    }
                    className="
                      bg-green-500
                      hover:bg-green-600
                      text-white
                      px-4
                      py-2
                      rounded-lg
                    "
                  >
                    Accept
                  </button>

                  <button
                    onClick={() =>
                      handleReject(
                        req.id
                      )
                    }
                    className="
                      bg-red-500
                      hover:bg-red-600
                      text-white
                      px-4
                      py-2
                      rounded-lg
                    "
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}