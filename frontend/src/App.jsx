import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

import { useEffect } from "react";

import { Toaster, toast } from "react-hot-toast";

import { startSignalRConnection } from "./realtime/signalr";
import { getCurrentUser } from "./api/auth";

export default function App() {

  useEffect(() => {

    const initRealtime = async () => {
      try {

        // CHECK IF LOGGED IN VIA COOKIE
        const res = await getCurrentUser();
        const user = res.data?.data;

        if (!user) return;

        startSignalRConnection(
          (message) => {

            console.log(
              "NOTIFICATION:",
              message
            );

            const isRejected =
              typeof message === "string" &&
              message.toLowerCase().includes("rejected");

            if (isRejected) {
              toast("❌ " + message, {
                duration: 6000,
                style: {
                  background: "#fef2f2",
                  color: "#991b1b",
                  border: "2px solid #fca5a5",
                  borderRadius: "16px",
                  padding: "16px 24px",
                  fontSize: "15px",
                  fontWeight: "600",
                  boxShadow: "0 8px 30px rgba(239,68,68,0.25)",
                  minWidth: "320px",
                  textAlign: "center",
                },
              });
            } else {
              toast("✅ " + message, {
                duration: 6000,
                style: {
                  background: "#f0fdf4",
                  color: "#166534",
                  border: "2px solid #86efac",
                  borderRadius: "16px",
                  padding: "16px 24px",
                  fontSize: "15px",
                  fontWeight: "600",
                  boxShadow: "0 8px 30px rgba(34,197,94,0.25)",
                  minWidth: "320px",
                  textAlign: "center",
                },
              });
            }
          }
        );

      } catch {
        // NOT LOGGED IN — DO NOTHING
      }
    };

    initRealtime();

  }, []);

  return (
    <>
      <Toaster
        position="top-center"
        containerStyle={{
          top: 40,
        }}
        toastOptions={{
          style: {
            borderRadius: "16px",
            padding: "16px 24px",
            fontSize: "15px",
            fontWeight: "600",
            minWidth: "320px",
            textAlign: "center",
          },
        }}
      />

      <Navbar />

      <AppRoutes />
    </>
  );
}