export default function QRScanner({ rackId, onScan }) {
  return (
    <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-3 border-2 border-purple-500 border-dashed rounded-lg flex items-center justify-center">
          <span className="text-purple-500 text-xs">QR</span>
        </div>
        <p className="text-sm text-purple-700 mb-3">
          Position QR code in scanner
        </p>
        <button
          onClick={() => onScan(rackId)}
          className="px-4 py-2 bg-purple-500 text-white text-sm rounded hover:bg-purple-600 transition-colors"
        >
          Simulate Scan
        </button>
      </div>
    </div>
  );
}
