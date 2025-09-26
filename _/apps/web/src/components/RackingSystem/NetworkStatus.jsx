import { useNetworkStatus } from "@/hooks/useNetworkStatus";

export default function NetworkStatus() {
  const connectionStatus = useNetworkStatus();

  return (
    <div className="mb-6 bg-white rounded-lg shadow-lg p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">
          Network Status
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                connectionStatus.wifi ? "bg-green-500" : "bg-gray-400"
              }`}
            ></div>
            <span className="text-sm text-gray-600">WiFi</span>
            <span
              className={`text-xs px-2 py-1 rounded ${
                connectionStatus.wifi
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {connectionStatus.wifi ? "Connected" : "Disconnected"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                connectionStatus.cable ? "bg-blue-500" : "bg-gray-400"
              }`}
            ></div>
            <span className="text-sm text-gray-600">Ethernet</span>
            <span
              className={`text-xs px-2 py-1 rounded ${
                connectionStatus.cable
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {connectionStatus.cable ? "Connected" : "Disconnected"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                connectionStatus.online ? "bg-green-500" : "bg-red-500"
              }`}
            ></div>
            <span
              className={`text-sm font-medium ${
                connectionStatus.online ? "text-green-600" : "text-red-600"
              }`}
            >
              {connectionStatus.online ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
