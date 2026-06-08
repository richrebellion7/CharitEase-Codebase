
import { Link } from "react-router-dom";
import { NGO } from "@/context/CharitEaseContext";
import { Card } from "@/components/ui/card";

interface CampaignCardProps {
  ngo: NGO;
}

const CampaignCard = ({ ngo }: CampaignCardProps) => {
  // Calculate percentage raised
  const percentageRaised = Math.min(Math.round((ngo.raised / ngo.target) * 100), 100);
  
  return (
    <Card className="card-shadow overflow-hidden flex flex-col h-full transition-transform hover:scale-[1.02] duration-300">
      <div 
        className="h-40 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url(${ngo.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
            {ngo.cause}
          </span>
          <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full ml-2">
            {ngo.location}
          </span>
        </div>
        
        <h3 className="text-xl font-bold mb-1">{ngo.name}</h3>
        <p className="text-gray-700 font-medium mb-3">{ngo.campaignTitle}</p>
        
        <div className="mt-auto">
          <div className="mb-1.5">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${percentageRaised}%` }}
              />
            </div>
          </div>
          
          <div className="flex justify-between mb-3">
            <span className="text-gray-700">
              <span className="font-semibold">₹{ngo.raised.toLocaleString()}</span> raised
            </span>
            <span className="text-gray-600 text-sm">of ₹{ngo.target.toLocaleString()}</span>
          </div>
          
          <Link 
            to={`/campaign/${ngo.id}`}
            className="btn-primary inline-block text-center w-full"
          >
            View Campaign
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default CampaignCard;
