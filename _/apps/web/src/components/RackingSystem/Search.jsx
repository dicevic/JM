import { useState } from "react";

const highlightMatch = (text, query) => {
  if (!query.trim()) return text;
  const parts = text.split(new RegExp(`(${query})`, "gi"));
  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span key={index} className="bg-yellow-200 font-bold">
        {part}
      </span>
    ) : (
      part
    ),
  );
};

export default function Search({ racks, setRacks }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const performSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    const results = [];

    racks.forEach((rack) => {
      rack.lines.forEach((line) => {
        line.pallets.forEach((pallet) => {
          if (pallet.occupied) {
            const matchesWork = pallet.work.toLowerCase().includes(query);
            const matchesPalletId =
              `pallet ${pallet.id}`.includes(query) ||
              `p${pallet.id}`.includes(query);
            const matchesDate = pallet.date.toLowerCase().includes(query);
            const matchesLocation =
              `rack ${rack.id}`.includes(query) ||
              `line ${line.id}`.includes(query);

            if (
              matchesWork ||
              matchesPalletId ||
              matchesDate ||
              matchesLocation
            ) {
              results.push({
                rack: rack,
                line: line,
                pallet: pallet,
                location: `${rack.name} - Line ${line.id} - Pallet ${pallet.id}`,
                matchType: matchesWork
                  ? "Work"
                  : matchesPalletId
                  ? "Pallet"
                  : matchesDate
                  ? "Date"
                  : "Location",
              });
            }
          }
        });
      });
    });

    setSearchResults(results);
    setShowSearchResults(true);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowSearchResults(false);
  };

  return (
    <div className="mb-8 bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Search Pallets
      </h3>
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && performSearch()}
          placeholder="Search by work description, pallet number, date, or location..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={performSearch}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Search
        </button>
        {showSearchResults && (
          <button
            onClick={clearSearch}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {showSearchResults && (
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-md font-medium text-gray-700 mb-3">
            Search Results ({searchResults.length} found)
          </h4>
          {searchResults.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No pallets found matching "{searchQuery}"
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-3 px-4 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">
                      {highlightMatch(result.pallet.work, searchQuery)}
                    </div>
                    <div className="text-sm text-gray-600">
                      Location:{" "}
                      {highlightMatch(result.location, searchQuery)}
                    </div>
                    {result.pallet.date && (
                      <div className="text-sm text-gray-500">
                        Date:{" "}
                        {highlightMatch(result.pallet.date, searchQuery)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                      {result.matchType} Match
                    </span>
                    <button
                      onClick={() => {
                        setRacks((prevRacks) =>
                          prevRacks.map((rack) =>
                            rack.id === result.rack.id
                              ? {
                                  ...rack,
                                  isOpen: true,
                                  lines: rack.lines.map((line) =>
                                    line.id === result.line.id
                                      ? { ...line, isExpanded: true }
                                      : line,
                                  ),
                                }
                              : rack,
                          ),
                        );
                      }}
                      className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                    >
                      Go to Pallet
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
