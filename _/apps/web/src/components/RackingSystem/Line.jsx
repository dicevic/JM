export default function Line({
  rack,
  line,
  toggleLine,
  isLineEmpty,
  getOccupiedPalletsInLine,
  updatePallet,
}) {
  const isEmpty = isLineEmpty(rack, line.id);
  const occupiedPallets = line.pallets.filter((pallet) => pallet.occupied);

  return (
    <div className="space-y-2">
      <div
        onClick={() => toggleLine(rack.id, line.id)}
        className={`w-full h-16 border-2 rounded-lg cursor-pointer transition-all duration-200 flex flex-col items-center justify-center ${
          isEmpty
            ? "bg-green-50 border-green-300 hover:bg-green-100"
            : "bg-yellow-50 border-yellow-300 hover:bg-yellow-100"
        } ${line.isExpanded ? "ring-2 ring-blue-400 shadow-lg" : ""}`}
      >
        <div
          className={`text-sm font-bold ${
            isEmpty ? "text-green-700" : "text-yellow-700"
          }`}
        >
          Line {line.id}
        </div>
        <div className="text-xs text-gray-600">
          {getOccupiedPalletsInLine(line)}/12
        </div>
      </div>

      {line.isExpanded && (
        <div className="border rounded-lg p-3 bg-white shadow-md">
          <div className="mb-2">
            <div
              className={`text-sm font-medium mb-2 ${
                isEmpty ? "text-green-700" : "text-yellow-700"
              }`}
            >
              Line {line.id} Details
              {rack.scanResult && (
                <div className="text-xs text-blue-600 mt-1">
                  Last scan: {rack.scanResult.timestamp}
                </div>
              )}
            </div>

            {!isEmpty && (
              <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs">
                <p className="font-medium text-yellow-800 mb-1">
                  Current Pallets:
                </p>
                <div className="space-y-1">
                  {occupiedPallets.map((pallet) => (
                    <div
                      key={pallet.id}
                      className="flex justify-between items-center"
                    >
                      <span className="text-yellow-700">
                        P{pallet.id}: {pallet.work}
                      </span>
                      <span className="text-yellow-600">{pallet.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-1">
              {line.pallets.map((pallet) => (
                <div key={pallet.id} className="space-y-1">
                  <input
                    type="text"
                    value={pallet.work}
                    onChange={(e) =>
                      updatePallet(rack.id, line.id, pallet.id, e.target.value)
                    }
                    placeholder={`P${pallet.id}`}
                    className={`w-full px-2 py-1 border rounded text-xs transition-colors ${
                      pallet.occupied
                        ? "border-orange-300 bg-orange-50"
                        : "border-gray-300 bg-white"
                    } focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent`}
                  />
                  {pallet.occupied && pallet.date && (
                    <div className="text-xs text-gray-500 truncate">
                      {pallet.date}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-1">
                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    isEmpty ? "bg-green-500" : "bg-orange-500"
                  }`}
                  style={{
                    width: `${(getOccupiedPalletsInLine(line) / 12) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
