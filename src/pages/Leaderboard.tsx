
import Navbar from "@/components/Navbar";
import { useCharitEase } from "@/context/CharitEaseContext";
import { CircleDollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";

const Leaderboard = () => {
  const { leaderboard, donor } = useCharitEase();

  // Find current user's position in the leaderboard
  const userRank = leaderboard.findIndex((d) => d.id === donor.id) + 1;

  // Get top three for podium display
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <Navbar />

      <div className="bg-charit-primary text-white py-8">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-2">CharitPoints Leaderboard</h1>
          <p className="text-white/80">
            Top donors making the biggest impact through their generosity.
          </p>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Podium for top 3 (desktop view) */}
        <div className="hidden md:flex items-end justify-center mb-12 mt-4">
          {topThree.map((donor, index) => {
            // Determine position
            const positions = [1, 0, 2]; // Center, Left, Right
            const position = positions[index];
            
            // Determine height based on position
            const heights = ["h-32", "h-40", "h-24"];
            const height = heights[position];
            
            // Determine background and position label
            const colors = ["bg-gray-400", "bg-yellow-500", "bg-amber-700"];
            const positions_text = ["2nd", "1st", "3rd"];
            
            return (
              <div 
                key={donor.id} 
                className="flex flex-col items-center mx-4"
                style={{ order: position }}
              >
                <div className="text-center mb-3">
                  <p className="font-bold text-lg">{donor.name}</p>
                  <div className="flex items-center justify-center text-charit-primary">
                    <CircleDollarSign className="w-4 h-4 mr-1" />
                    <span className="font-semibold">{donor.charitPoints} points</span>
                  </div>
                </div>
                
                <div className={`${height} w-40 ${colors[position]} rounded-t-lg flex items-center justify-center`}>
                  <span className="text-white font-bold text-2xl">{positions_text[position]}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete leaderboard */}
        <Card className="card-shadow overflow-hidden">
          <div className="p-4 bg-gray-50 border-b">
            <h2 className="font-bold text-xl">Top Donors</h2>
          </div>
          
          <div className="divide-y">
            {leaderboard.map((leaderboardDonor, index) => {
              const isCurrentUser = leaderboardDonor.id === donor.id;
              
              return (
                <div 
                  key={leaderboardDonor.id} 
                  className={`p-4 flex items-center justify-between ${
                    isCurrentUser ? "bg-charit-primary/5" : ""
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center mr-4 ${
                      index < 3 
                        ? ["bg-yellow-500", "bg-gray-400", "bg-amber-700"][index] 
                        : "bg-gray-200"
                    }`}>
                      <span className={`font-bold ${index < 3 ? "text-white" : "text-gray-700"}`}>
                        {index + 1}
                      </span>
                    </div>
                    
                    <div>
                      <p className="font-medium">
                        {leaderboardDonor.name}
                        {isCurrentUser && <span className="text-charit-primary ml-2">(You)</span>}
                      </p>
                      
                      {leaderboardDonor.donations && (
                        <p className="text-xs text-gray-500">
                          {leaderboardDonor.donations.length} donations
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CircleDollarSign className="w-4 h-4 text-charit-primary mr-1" />
                    <span className="font-semibold">{leaderboardDonor.charitPoints}</span>
                  </div>
                </div>
              );
            })}
            
            {/* Show current user if not in leaderboard */}
            {userRank === 0 && donor.charitPoints > 0 && (
              <>
                <div className="p-4 text-center text-gray-500 text-sm">
                  • • •
                </div>
                <div className="p-4 flex items-center justify-between bg-charit-primary/5">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center mr-4">
                      <span className="font-bold text-gray-700">?</span>
                    </div>
                    <div>
                      <p className="font-medium">
                        {donor.name} <span className="text-charit-primary">(You)</span>
                      </p>
                      <p className="text-xs text-gray-500">
                        {donor.donations.length} donations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <CircleDollarSign className="w-4 h-4 text-charit-primary mr-1" />
                    <span className="font-semibold">{donor.charitPoints}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Stats and info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <Card className="card-shadow p-6">
            <h3 className="font-semibold mb-2">How It Works</h3>
            <p className="text-gray-600 text-sm mb-4">
              The CharitPoints system rewards donors for their generosity and encourages continued support for important causes.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start">
                <span className="bg-charit-primary/20 text-charit-primary rounded-full h-5 w-5 flex items-center justify-center mr-2 mt-0.5">1</span>
                <span>Donate to NGO campaigns</span>
              </li>
              <li className="flex items-start">
                <span className="bg-charit-primary/20 text-charit-primary rounded-full h-5 w-5 flex items-center justify-center mr-2 mt-0.5">2</span>
                <span>Earn 1 CharitPoint for every ₹1 donated</span>
              </li>
              <li className="flex items-start">
                <span className="bg-charit-primary/20 text-charit-primary rounded-full h-5 w-5 flex items-center justify-center mr-2 mt-0.5">3</span>
                <span>Climb the leaderboard rankings</span>
              </li>
              <li className="flex items-start">
                <span className="bg-charit-primary/20 text-charit-primary rounded-full h-5 w-5 flex items-center justify-center mr-2 mt-0.5">4</span>
                <span>Redeem points for exclusive rewards</span>
              </li>
            </ul>
          </Card>

          <Card className="card-shadow p-6">
            <h3 className="font-semibold mb-2">Your Stats</h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 text-sm mb-1">Current Rank</p>
                <p className="text-2xl font-bold">
                  {userRank > 0 ? `#${userRank}` : "Not Ranked"}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">CharitPoints</p>
                <div className="flex items-center">
                  <CircleDollarSign className="w-5 h-5 text-charit-primary mr-1" />
                  <span className="text-2xl font-bold">{donor.charitPoints}</span>
                </div>
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Donations</p>
                <p className="text-2xl font-bold">
                  ₹{donor.donations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>

          <Card className="card-shadow p-6">
            <h3 className="font-semibold mb-2">Leaderboard Stats</h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 text-sm mb-1">Top Donor</p>
                <p className="text-xl font-bold">
                  {leaderboard[0]?.name || "No donors yet"}
                </p>
                {leaderboard[0] && (
                  <div className="flex items-center text-charit-primary">
                    <CircleDollarSign className="w-4 h-4 mr-1" />
                    <span>{leaderboard[0].charitPoints} points</span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Points to Next Rank</p>
                {userRank > 1 ? (
                  <p className="text-xl font-bold">
                    {leaderboard[userRank - 2].charitPoints - donor.charitPoints}
                  </p>
                ) : userRank === 1 ? (
                  <p className="text-green-600 font-bold">You're #1!</p>
                ) : (
                  <p className="text-xl font-bold">
                    {leaderboard[leaderboard.length - 1]?.charitPoints - donor.charitPoints + 1 || "N/A"}
                  </p>
                )}
              </div>
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Donors</p>
                <p className="text-xl font-bold">{leaderboard.length + (userRank === 0 ? 1 : 0)}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
