import * as signalR from "@microsoft/signalr";

let connection = null;

export const startSignalRConnection = async (
  onReceiveNotification
) => {

  // already connected
  if (
    connection &&
    connection.state !==
      signalR.HubConnectionState.Disconnected
  ) {
    return connection;
  }

  // GET TOKEN
  const token =
    localStorage.getItem("token");

  connection =
    new signalR.HubConnectionBuilder()

      .withUrl(
        "http://localhost:8080/hubs/notifications",
        {
          accessTokenFactory: () => token,
        }
      )

      .withAutomaticReconnect()

      .configureLogging(
        signalR.LogLevel.Information
      )

      .build();

  // RECEIVE EVENT
  connection.on(
    "ReceiveNotification",
    (message) => {

      console.log(
        "MESSAGE RECEIVED:",
        message
      );

      onReceiveNotification(message);
    }
  );

  try {

    await connection.start();

    console.log(
      "SignalR Connected 🔥"
    );

  } catch (err) {

    console.log(
      "SignalR Start Error:",
      err
    );
  }

  return connection;
};

export const stopSignalRConnection =
  async () => {

    if (connection) {

      try {

        await connection.stop();

        console.log(
          "SignalR Stopped ❌"
        );

      } catch (err) {

        console.log(
          "SignalR Stop Error:",
          err
        );
      }

      connection = null;
    }
  };