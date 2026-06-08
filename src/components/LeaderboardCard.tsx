
import { Donor } from "@/context/CharitEaseContext";
import { Card } from "@/components/ui/card";
import { CircleDollarSign } from "lucide-react";

interface LeaderboardCardProps {
  donors: Donor[];
  compact?: boolean;
}

const LeaderboardCard = ({ donors, compact = false }: LeaderboardCardProps) => {
  // If compact, show only top 5
  const displayDonors = compact ? donors.slice(0, 5) : donors;

  return (
    <Card className="card-shadow overflow-hidden">
      <div className="bg-charit-primary p-4">
        <h2 className="text-white text-xl font-semibold">Top Donors</h2>
        {compact && (
          <p className="text-white/80 text-sm">CharitPoints Leaders</p>
        )}
      </div>

      <div className="p-2">
        {displayDonors.map((donor, index) => (
          <div 
            key={donor.id} 
            className={`flex items-center justify-between p-3 ${
              index !== displayDonors.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center ${getLeaderColor(index)}`}>
                {index < 3 ? (
                  <span className="font-bold text-white">{index + 1}</span>
                ) : (
                  <span className="font-medium text-gray-700">#{index + 1}</span>
                )}
              </div>
              <div>
                <p className="font-medium">{donor.name}</p>
                {!compact && (
                  <p className="text-xs text-gray-500">
                    Total donations: {donor.donations.length}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center">
              <CircleDollarSign className="w-4 h-4 text-charit-primary mr-1" />
              <span className="font-semibold">{donor.charitPoints}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Helper function to get appropriate background color based on ranking
const getLeaderColor = (index: number): string => {
  switch (index) {
    case 0:
      return "bg-yellow-500"; // Gold for 1st place
    case 1:
      return "bg-gray-400"; // Silver for 2nd place
    case 2:
      return "bg-amber-700"; // Bronze for 3rd place
    default:
      return "bg-gray-200"; // Regular for other places
  }
};

export default LeaderboardCard;
