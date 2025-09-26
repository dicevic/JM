export default function ScanResults({ scanResult }) {
  if (!scanResult) return null;

  return (
    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <h4 className="font-semibold text-blue-800 mb-2">Scan Results</h4>
      <p className="text-sm text-blue-700 mb-2">
        Scanned: {scanResult.timestamp}
      </p>
      <div className="mb-2">
        <p className="text-sm text-green-700 font-medium">
          ✓ Available Empty Lines:{" "}
          {scanResult.emptyLines.length > 0
            ? scanResult.emptyLines.join(", ")
            : "None"}
        </p>
      </div>
      <div className="mb-2">
        <p className="text-sm text-orange-700 font-medium">
          📦 Occupied Lines:{" "}
          {scanResult.occupiedLines.length > 0
            ? scanResult.occupiedLines
                .map((line) => `${line.id}(${line.occupiedCount}/12)`)
                .join(", ")
            : "None"}
        </p>
      </div>
      <p className="text-sm text-blue-700">
        Total: {scanResult.emptyLines.length} empty +{" "}
        {scanResult.occupiedLines.length} occupied = {scanResult.totalLines}{" "}
        lines
      </p>
    </div>
  );
}
