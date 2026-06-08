
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCharitEase } from "@/context/CharitEaseContext";
import Navbar from "@/components/Navbar";
import DonationModal from "@/components/DonationModal";
import { Button } from "@/components/ui/button";
import { CircleDollarSign } from "lucide-react";

const NGOCampaign = () => {
  const { id } = useParams<{ id: string }>();
  const { ngos } = useCharitEase();
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  
  const ngo = ngos.find((ngo) => ngo.id === id);
  
  if (!ngo) {
    return (
      <>
        <Navbar />
        <div className="container-custom py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Campaign Not Found</h2>
          <p className="text-gray-600 mb-6">The campaign you're looking for doesn't exist or has been removed.</p>
          <Link to="/" className="btn-primary">
            Return to Home
          </Link>
        </div>
      </>
    );
  }
  
  // Calculate percentage raised
  const percentageRaised = Math.min(Math.round((ngo.raised / ngo.target) * 100), 100);
  
  return (
    <div className="min-h-screen bg-gray-50 pb-16 md:pb-0">
      <Navbar />
      
      <div 
        className="h-64 md:h-80 bg-cover bg-center relative"
        style={{ 
          backgroundImage: `url(${ngo.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
          <div className="container-custom pb-8">
            <div className="inline-flex gap-2 mb-3">
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {ngo.cause}
              </span>
              <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {ngo.location}
              </span>
            </div>
            <h1 className="text-white text-3xl md:text-4xl font-bold">{ngo.name}</h1>
          </div>
        </div>
      </div>
      
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-shadow p-6">
              <h2 className="text-2xl font-bold mb-2">{ngo.campaignTitle}</h2>
              
              <div className="mb-6">
                {ngo.description ? (
                  <p className="text-gray-700">{ngo.description}</p>
                ) : (
                  <p className="text-gray-600">
                    This campaign aims to make a positive impact in the {ngo.cause} sector through 
                    targeted interventions and community involvement. Your support will help us 
                    achieve our goals and create lasting change for those in need.
                  </p>
                )}
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Impact</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-charit-primary text-xl font-bold mb-1">Awareness</div>
                    <p className="text-gray-600 text-sm">Spreading knowledge about important issues</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-charit-primary text-xl font-bold mb-1">Community</div>
                    <p className="text-gray-600 text-sm">Building stronger communities through cooperation</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <div className="text-charit-primary text-xl font-bold mb-1">Innovation</div>
                    <p className="text-gray-600 text-sm">Finding new solutions to persistent problems</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="card-shadow p-6">
              <div className="mb-5">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-2xl font-bold">₹{ngo.raised.toLocaleString()}</span>
                  <span className="text-gray-500">of ₹{ngo.target.toLocaleString()}</span>
                </div>
                
                <div className="progress-bar mb-2">
                  <div 
                    className="progress-fill"
                    style={{ width: `${percentageRaised}%` }}
                  />
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{percentageRaised}% raised</span>
                  {ngo.raised > 0 && (
                    <span className="text-gray-600">from {Math.floor(ngo.raised / 500)} donors</span>
                  )}
                </div>
              </div>
              
              <Button 
                className="btn-accent w-full text-lg py-6 flex items-center justify-center gap-2 mb-4"
                onClick={() => setIsDonationModalOpen(true)}
              >
                <CircleDollarSign className="w-5 h-5" />
                Donate Now
              </Button>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <CircleDollarSign className="w-4 h-4 text-charit-primary" />
                  CharitPoints Reward
                </h4>
                <p className="text-sm text-gray-600">
                  Earn 1 CharitPoint for every ₹1 you donate. Redeem your points for exclusive rewards!
                </p>
              </div>
            </div>
            
            <div className="card-shadow p-6">
              <h3 className="font-semibold mb-4">Share this campaign</h3>
              <div className="flex gap-3">
                <button className="flex-1 bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors">
                  Facebook
                </button>
                <button className="flex-1 bg-sky-400 text-white py-2 rounded-md hover:bg-sky-500 transition-colors">
                  Twitter
                </button>
                <button className="flex-1 bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition-colors">
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Donation Modal */}
      <DonationModal 
        ngo={ngo}
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
      />
    </div>
  );
};

export default NGOCampaign;
