import Line from "./Line";
import ScanResults from "./ScanResults";
import QRScanner from "./QRScanner";

export default function Rack({
  rack,
  getOccupiedPalletsInRack,
  toggleScanner,
  toggleRack,
  simulateQRScan,
  toggleLine,
  isLineEmpty,
  getOccupiedPalletsInLine,
  updatePallet,
}) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{rack.name}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">
            {getOccupiedPalletsInRack(rack)}/240 pallets
          </span>
          <button
            onClick={() => toggleScanner(rack.id)}
            className={`px-3 py-1 text-white text-sm rounded transition-colors ${
              rack.isScanning
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-purple-500 hover:bg-purple-600"
            }`}
          >
            {rack.isScanning ? "Stop Scan" : "QR Scan"}
          </button>
          <button
            onClick={() => toggleRack(rack.id)}
            className={`px-3 py-1 text-white text-sm rounded transition-colors ${
              rack.isOpen
                ? "bg-blue-500 hover:bg-blue-600"
                : "bg-gray-500 hover:bg-gray-600"
            }`}
          >
            {rack.isOpen ? "Close" : "Open"}
          </button>
        </div>
      </div>

      {rack.isScanning && <QRScanner rackId={rack.id} onScan={simulateQRScan} />}

      <ScanResults scanResult={rack.scanResult} />

      {rack.isOpen && (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <div className="grid grid-cols-4 gap-3">
            {rack.lines.map((line) => (
              <Line
                key={line.id}
                rack={rack}
                line={line}
                toggleLine={toggleLine}
                isLineEmpty={isLineEmpty}
                getOccupiedPalletsInLine={getOccupiedPalletsInLine}
                updatePallet={updatePallet}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${(getOccupiedPalletsInRack(rack) / 240) * 100}%`,
            }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-1 text-center">
          {Math.round((getOccupiedPalletsInRack(rack) / 240) * 100)}% capacity
        </p>
      </div>
    </div>
  );
}
