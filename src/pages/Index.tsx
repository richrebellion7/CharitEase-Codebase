
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCharitEase } from "@/context/CharitEaseContext";
import Navbar from "@/components/Navbar";
import CampaignCard from "@/components/CampaignCard";
import LeaderboardCard from "@/components/LeaderboardCard";

const Index = () => {
  const { ngos, leaderboard } = useCharitEase();
  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Filter NGOs based on cause
  const filteredNGOs = activeFilter === "all" 
    ? ngos 
    : ngos.filter(ngo => ngo.cause === activeFilter);

  // Get unique causes for filtering
  const causes = ["all", ...Array.from(new Set(ngos.map(ngo => ngo.cause)))];

  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-charit-primary text-white py-10 md:py-16">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Make a Difference with CharitEase</h1>
            <p className="text-lg md:text-xl text-white/90 mb-6">
              Support causes you care about and earn rewards while creating positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/ngo-form" className="btn-accent">
                Register an NGO
              </Link>
              <Link to="/leaderboard" className="bg-white/10 hover:bg-white/20 transition-colors text-white px-6 py-2 rounded-md">
                View Leaderboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="md:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
              <h2 className="text-2xl font-bold mb-2 sm:mb-0">Campaigns</h2>
              
              {/* Filter by cause */}
              <div className="flex flex-wrap gap-2">
                {causes.map((cause) => (
                  <button
                    key={cause}
                    onClick={() => setActiveFilter(cause)}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${
                      activeFilter === cause
                        ? "bg-charit-primary text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {cause.charAt(0).toUpperCase() + cause.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {filteredNGOs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                {filteredNGOs.map((ngo) => (
                  <CampaignCard key={ngo.id} ngo={ngo} />
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-white rounded-lg shadow-sm">
                <p className="text-gray-600">No campaigns found for this cause.</p>
                <p className="mt-2">
                  <button 
                    onClick={() => setActiveFilter("all")} 
                    className="text-charit-primary hover:underline"
                  >
                    View all campaigns
                  </button>
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <LeaderboardCard donors={leaderboard} compact />

            <div className="card-shadow p-5">
              <h3 className="text-lg font-bold mb-2">About CharitEase</h3>
              <p className="text-gray-600 mb-4">
                CharitEase connects donors with causes they care about, while rewarding 
                generosity through our CharitPoints system.
              </p>
              <h4 className="font-semibold mb-1">How it works:</h4>
              <ul className="text-sm text-gray-600 space-y-1 list-disc pl-5 mb-4">
                <li>Donate to campaigns you care about</li>
                <li>Earn 1 CharitPoint for every ₹1 donated</li>
                <li>Redeem points for exclusive rewards</li>
                <li>Track your impact and donations</li>
              </ul>
              <Link 
                to="/profile" 
                className="text-charit-primary hover:underline text-sm font-medium"
              >
                View your donor profile →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
