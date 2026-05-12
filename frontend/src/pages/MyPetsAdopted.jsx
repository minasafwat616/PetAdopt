import { useEffect, useState } from "react";

// =========================
// API FUNCTIONS
// =========================
import {
  getPendingAdoptions,
  acceptAdoption,
  rejectAdoption,
} from "../api/owner";

export default function AdoptionRequests() {

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // FETCH REQUESTS
  // =========================
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);

        const response = await getPendingAdoptions();

        const data = Array.isArray(response?.data?.data)
          ? response.data.data
          : [];

        setRequests(data);

      } catch (err) {
        console.log(err.response?.data || err.message);
        setRequests([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  // =========================
  // ACCEPT
  // =========================
  const handleAccept = async (id) => {
    try {
      await acceptAdoption(id);

      setRequests((prev) =>
        prev.filter((req) => req.id !== id)
      );

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // =========================
  // REJECT
  // =========================
  const handleReject = async (id) => {
    try {
      await rejectAdoption(id);

      setRequests((prev) =>
        prev.filter((req) => req.id !== id)
      );

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Adoption Requests
        </h1>
        <p className="text-gray-500 mt-1">
          Manage adoption requests
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-center text-gray-500">
          Loading requests...
        </div>
      ) : requests.length === 0 ? (
        <div className="text-center text-gray-500">
          No requests found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {requests.map((request) => {

            const isPending =
              request.status?.toLowerCase() === "pending";

            return (
              <div
                key={request.id}
                className="bg-white rounded-2xl shadow-md p-6 border"
              >

                {/* HEADER */}
                <div className="flex justify-between items-center mb-5">

                  <h2 className="text-xl font-bold text-gray-800">
                    {request.petName || "Unknown Pet"}
                  </h2>

                  <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full">
                    {request.status}
                  </span>

                </div>

                {/* INFO */}
                <div className="space-y-3 text-sm text-gray-600">

                  <div className="flex justify-between">
                    <span>Request ID</span>
                    <span>#{request.id}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Pet ID</span>
                    <span>#{request.petId}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Adopter</span>
                    <span>{request.adopterName || "Unknown"}</span>
                  </div>

                  <div className="pt-2 border-t">
                    <p className="font-medium mb-1">
                      Requested At
                    </p>
                    <p className="text-gray-500">
                      {formatDate(request.requestedAt)}
                    </p>
                  </div>

                </div>

                {/* ACTIONS → ONLY IF PENDING */}
                {isPending && (
                  <div className="flex gap-3 mt-6">

                    <button
                      onClick={() => handleAccept(request.id)}
                      className="flex-1 bg-green-600 text-white py-2.5 rounded-xl"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() => handleReject(request.id)}
                      className="flex-1 bg-red-500 text-white py-2.5 rounded-xl"
                    >
                      Reject
                    </button>

                  </div>
                )}

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}