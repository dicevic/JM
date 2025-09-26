import { useState } from "react";

const initialRacks = Array.from({ length: 5 }, (_, rackIndex) => ({
  id: rackIndex + 1,
  name: `Rack ${rackIndex + 1}`,
  isOpen: true,
  isScanning: false,
  scanResult: null,
  lines: Array.from({ length: 20 }, (_, lineIndex) => ({
    id: lineIndex + 1,
    isExpanded: false,
    pallets: Array.from({ length: 12 }, (_, palletIndex) => ({
      id: palletIndex + 1,
      work: "",
      date: "",
      occupied: false,
    })),
  })),
}));

export function useRackingState() {
  const [racks, setRacks] = useState(initialRacks);

  const getEmptyLines = (rack) => {
    return rack.lines
      .filter((line) => line.pallets.every((pallet) => !pallet.occupied))
      .map((line) => line.id);
  };

  const getOccupiedLines = (rack) => {
    return rack.lines
      .filter((line) => line.pallets.some((pallet) => pallet.occupied))
      .map((line) => ({
        id: line.id,
        occupiedCount: line.pallets.filter((pallet) => pallet.occupied).length,
        pallets: line.pallets.filter((pallet) => pallet.occupied),
      }));
  };

  const toggleRack = (rackId) => {
    setRacks((prevRacks) =>
      prevRacks.map((rack) =>
        rack.id === rackId ? { ...rack, isOpen: !rack.isOpen } : rack,
      ),
    );
  };

  const toggleLine = (rackId, lineId) => {
    setRacks((prevRacks) =>
      prevRacks.map((rack) =>
        rack.id === rackId
          ? {
              ...rack,
              lines: rack.lines.map((line) =>
                line.id === lineId
                  ? { ...line, isExpanded: !line.isExpanded }
                  : line,
              ),
            }
          : rack,
      ),
    );
  };

  const toggleScanner = (rackId) => {
    setRacks((prevRacks) =>
      prevRacks.map((rack) =>
        rack.id === rackId
          ? {
              ...rack,
              isScanning: !rack.isScanning,
              scanResult: !rack.isScanning ? null : rack.scanResult,
            }
          : rack,
      ),
    );
  };

  const simulateQRScan = (rackId) => {
    const rack = racks.find((r) => r.id === rackId);
    if (!rack) return;

    const mockQRData = `RACK_${rackId}_${Date.now()}`;
    const emptyLines = getEmptyLines(rack);
    const occupiedLines = getOccupiedLines(rack);
    const scanTimestamp = new Date().toLocaleString();

    setRacks((prevRacks) =>
      prevRacks.map((r) =>
        r.id === rackId
          ? {
              ...r,
              scanResult: {
                qrData: mockQRData,
                timestamp: scanTimestamp,
                emptyLines: emptyLines,
                occupiedLines: occupiedLines,
                totalLines: r.lines.length,
              },
              isScanning: false,
              lines: r.lines.map((line) => ({
                ...line,
                pallets: line.pallets.map((pallet) => ({
                  ...pallet,
                  date:
                    pallet.occupied && pallet.work
                      ? scanTimestamp
                      : pallet.date,
                })),
              })),
            }
          : r,
      ),
    );
  };

  const updatePallet = (rackId, lineId, palletId, work) => {
    setRacks((prevRacks) =>
      prevRacks.map((rack) =>
        rack.id === rackId
          ? {
              ...rack,
              lines: rack.lines.map((line) =>
                line.id === lineId
                  ? {
                      ...line,
                      pallets: line.pallets.map((pallet) =>
                        pallet.id === palletId
                          ? {
                              ...pallet,
                              work,
                              date:
                                work.trim() !== ""
                                  ? pallet.date ||
                                    new Date().toLocaleDateString()
                                  : "",
                              occupied: work.trim() !== "",
                            }
                          : pallet,
                      ),
                    }
                  : line,
              ),
            }
          : rack,
      ),
    );
  };

  const getOccupiedPalletsInLine = (line) => {
    return line.pallets.filter((pallet) => pallet.occupied).length;
  };

  const getOccupiedPalletsInRack = (rack) => {
    return rack.lines.reduce(
      (total, line) => total + getOccupiedPalletsInLine(line),
      0,
    );
  };

  const getTotalOccupiedPallets = () => {
    return racks.reduce(
      (total, rack) => total + getOccupiedPalletsInRack(rack),
      0,
    );
  };

  const isLineEmpty = (rack, lineId) => {
    const line = rack.lines.find((l) => l.id === lineId);
    if (!line) return true;
    return line.pallets.every((pallet) => !pallet.occupied);
  };

  return {
    racks,
    setRacks,
    toggleRack,
    toggleLine,
    toggleScanner,
    simulateQRScan,
    updatePallet,
    getOccupiedPalletsInLine,
    getOccupiedPalletsInRack,
    getTotalOccupiedPallets,
    isLineEmpty,
  };
}
