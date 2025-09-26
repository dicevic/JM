"use client";
import useUser from "@/utils/useUser";
import { useRackingState } from "@/hooks/useRackingState";
import Header from "@/components/RackingSystem/Header";
import NetworkStatus from "@/components/RackingSystem/NetworkStatus";
import Search from "@/components/RackingSystem/Search";
import Rack from "@/components/RackingSystem/Rack";
import SystemOverview from "@/components/RackingSystem/SystemOverview";
import ActiveWorkSummary from "@/components/RackingSystem/ActiveWorkSummary";

export default function RackingApp() {
  const { data: currentUser, loading: userLoading } = useUser();
  const {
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
  } = useRackingState();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <Header currentUser={currentUser} userLoading={userLoading} />
        <NetworkStatus />
        <Search racks={racks} setRacks={setRacks} />

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {racks.map((rack) => (
            <Rack
              key={rack.id}
              rack={rack}
              getOccupiedPalletsInRack={getOccupiedPalletsInRack}
              toggleScanner={toggleScanner}
              toggleRack={toggleRack}
              simulateQRScan={simulateQRScan}
              toggleLine={toggleLine}
              isLineEmpty={isLineEmpty}
              getOccupiedPalletsInLine={getOccupiedPalletsInLine}
              updatePallet={updatePallet}
            />
          ))}
        </div>

        <SystemOverview
          racks={racks}
          getOccupiedPalletsInRack={getOccupiedPalletsInRack}
          getTotalOccupiedPallets={getTotalOccupiedPallets}
        />

        <ActiveWorkSummary
          racks={racks}
          getTotalOccupiedPallets={getTotalOccupiedPallets}
        />
      </div>
    </div>
  );
}
