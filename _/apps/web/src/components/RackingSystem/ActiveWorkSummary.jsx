export default function ActiveWorkSummary({ racks, getTotalOccupiedPallets }) {
  return (
    <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Active Work Summary
      </h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {racks.flatMap((rack) =>
          rack.lines.flatMap((line) =>
            line.pallets
              .filter((pallet) => pallet.occupied)
              .map((pallet) => (
                <div
                  key={`${rack.id}-${line.id}-${pallet.id}`}
                  className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded"
                >
                  <div>
                    <span className="font-medium text-gray-800">
                      {pallet.work}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">
                      ({rack.name} - Line {line.id} - Pallet {pallet.id})
                    </span>
                  </div>
                  <span className="text-xs text-gray-600">{pallet.date}</span>
                </div>
              )),
          ),
        )}
        {getTotalOccupiedPallets() === 0 && (
          <p className="text-gray-500 text-center py-4">
            No active work currently
          </p>
        )}
      </div>
    </div>
  );
}
