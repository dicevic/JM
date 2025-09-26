"use client";
import { useState, useEffect } from "react";

export function useNetworkStatus() {
  const [connectionStatus, setConnectionStatus] = useState({
    wifi: false,
    cable: false,
    online: typeof navigator !== "undefined" ? navigator.onLine : true,
  });

  useEffect(() => {
    if (typeof navigator === "undefined") return;

    const updateOnlineStatus = () => {
      setConnectionStatus((prev) => ({
        ...prev,
        online: navigator.onLine,
      }));
    };

    const checkConnections = () => {
      const connection =
        navigator.connection ||
        navigator.mozConnection ||
        navigator.webkitConnection;

      if (connection) {
        const isWifi = connection.type === "wifi";
        const isCable = connection.type === "ethernet";

        setConnectionStatus((prev) => ({
          ...prev,
          wifi: isWifi,
          cable: isCable || (!isWifi && navigator.onLine),
        }));
      } else {
        setConnectionStatus((prev) => ({
          ...prev,
          wifi: navigator.onLine,
          cable: false,
        }));
      }
    };

    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);

    checkConnections();
    const interval = setInterval(checkConnections, 5000);

    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
      clearInterval(interval);
    };
  }, []);

  return connectionStatus;
}
