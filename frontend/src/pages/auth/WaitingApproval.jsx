import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, refreshToken } from "../../api/auth";

export default function WaitingPage() {
  const [status, setStatus] = useState("PendingApproval");
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const checkStatus = async () => {
      try {
        const res = await getCurrentUser();
        const user = res.data?.data;
        const userStatus = user?.status;
        const role = user?.role;

        if (!isMounted) return;

        // =========================
        // APPROVED
        // =========================
        if (userStatus === "Approved") {

          // 🔥 عمل refresh عشان ياخد token جديد فيه Approved
          await refreshToken();

          if (role === "Admin") {
            navigate("/");
            return;
          }
          if (role === "Owner") {
            navigate("/");
            return;
          }
          navigate("/");
          return;
        }

        // =========================
        // REJECTED
        // =========================
        if (userStatus === "Rejected") {
          setStatus("Rejected");
          return;
        }

        // =========================
        // PENDING
        // =========================
        setStatus("PendingApproval");

      } catch (err) {
        console.log(
          "Error:",
          err.response?.data || err.message
        );
      }
    };

    // first check
    checkStatus();

    // polling every 5 sec
    const intervalId = setInterval(() => {
      checkStatus();
    }, 5000);

    // cleanup
    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      {status === "PendingApproval" && (
        <>
          <h1 className="text-xl font-bold text-yellow-600">
            Waiting for admin approval...
          </h1>
          <p className="text-gray-500 mt-2">
            Please wait while we review your account.
          </p>
        </>
      )}
      {status === "Rejected" && (
        <>
          <h1 className="text-xl font-bold text-red-600">
            Your account was rejected
          </h1>
          <p className="text-gray-500 mt-2">
            Contact support for more information.
          </p>
        </>
      )}
    </div>
  );
}