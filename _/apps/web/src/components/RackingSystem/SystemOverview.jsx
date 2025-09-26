export default function SystemOverview({
  racks,
  getOccupiedPalletsInRack,
  getTotalOccupiedPallets,
}) {
  return (
    <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        System Overview
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {racks.map((rack) => (
          <div key={rack.id} className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {getOccupiedPalletsInRack(rack)}
            </div>
            <div className="text-sm text-gray-600">{rack.name}</div>
            <div className="text-xs text-gray-500">pallets</div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200 text-center">
        <div className="text-xl font-bold text-gray-800">
          Total: {getTotalOccupiedPallets()}/1200 pallets occupied
        </div>
      </div>
    </div>
  );
}
