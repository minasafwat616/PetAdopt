import { approveRequest, rejectRequest } from "../api/admin";

export default function RequestCard({ request, type, onDelete }) {

  const handleApprove = async () => {
    try {
      await approveRequest(request.id);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const handleReject = async () => {
    try {
      await rejectRequest(request.id);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const isPending = type === "pending";

  const btnBase =
    "text-sm px-4 py-2 rounded-lg font-medium transition";

  return (
    <div className="
      bg-white
      shadow-lg
      hover:shadow-xl
      transition
      p-5
      rounded-2xl
      flex
      justify-between
      items-center
      w-full
    ">

      {/* INFO */}
      <div className="flex flex-col gap-1">

        <h3 className="font-semibold text-lg text-gray-800">
          {request.fullName || request.email}
        </h3>

        <p className="text-sm text-gray-500">
          {request.email}
        </p>

      </div>

      {/* ACTIONS */}
      <div className="flex gap-2 items-center">

        {isPending && (
          <>
            <button
              onClick={handleApprove}
              className={`${btnBase} bg-green-500 hover:bg-green-600 text-white`}
            >
              Approve
            </button>

            <button
              onClick={handleReject}
              className={`${btnBase} bg-red-500 hover:bg-red-600 text-white`}
            >
              Reject
            </button>
          </>
        )}

        {!isPending && (
          <button
            onClick={() => onDelete(request.id)}
            className={`${btnBase} bg-gray-900 hover:bg-black text-white`}
          >
            Delete
          </button>
        )}

      </div>
    </div>
  );
}