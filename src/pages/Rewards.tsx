
import { useState } from "react";
import { useCharitEase } from "@/context/CharitEaseContext";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { 
  Alert,
  AlertDescription 
} from "@/components/ui/alert";

interface RewardItem {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  emoji: string;
}

const rewardItems: RewardItem[] = [
  {
    id: '1',
    name: 'Concert Ticket',
    description: 'Get a ticket to an upcoming charity concert event',
    pointsCost: 500,
    emoji: '🎫'
  },
  {
    id: '2',
    name: 'Signed Merch',
    description: 'Exclusive merchandise signed by celebrity supporters',
    pointsCost: 300,
    emoji: '🧢'
  },
  {
    id: '3',
    name: 'Branded Mug',
    description: 'A beautiful mug with our charity logo',
    pointsCost: 150,
    emoji: '☕'
  },
  {
    id: '4',
    name: 'Spotify Premium (1 Month)',
    description: 'One month of Spotify Premium subscription',
    pointsCost: 200,
    emoji: '💎'
  }
];

const Rewards = () => {
  const { donor } = useCharitEase();
  const { toast } = useToast();
  const [claimedRewards, setClaimedRewards] = useState<string[]>([]);

  const handleClaimReward = (reward: RewardItem) => {
    if (donor.charitPoints >= reward.pointsCost) {
      // In a real app, we would deduct points here
      setClaimedRewards([...claimedRewards, reward.id]);
      
      toast({
        title: "Reward Claimed!",
        description: `You've successfully claimed: ${reward.name}`,
      });
    } else {
      toast({
        title: "Not Enough Points",
        description: `You need ${reward.pointsCost - donor.charitPoints} more points to claim this reward.`,
        variant: "destructive"
      });
    }
  };

  const isRewardClaimed = (rewardId: string) => {
    return claimedRewards.includes(rewardId);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Navbar />
      
      <div className="container-custom py-8">
        <h1 className="text-3xl font-bold mb-6">CharitPoints & Rewards</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="card-shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Available Rewards</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {rewardItems.map((reward) => (
                  <Card key={reward.id} className="card-shadow bg-white transition-all duration-200 hover:shadow-md">
                    <div className="p-5">
                      <div className="flex items-center mb-3">
                        <span className="text-3xl mr-3">{reward.emoji}</span>
                        <h3 className="text-lg font-semibold">{reward.name}</h3>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4">{reward.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center font-semibold text-charit-primary">
                          <span>{reward.pointsCost} points</span>
                        </div>
                        
                        <Button
                          variant={isRewardClaimed(reward.id) ? "outline" : "default"}
                          className={isRewardClaimed(reward.id) ? "opacity-50" : "btn-primary"}
                          onClick={() => handleClaimReward(reward)}
                          disabled={isRewardClaimed(reward.id) || donor.charitPoints < reward.pointsCost}
                        >
                          {isRewardClaimed(reward.id) ? "Claimed" : "Claim"}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
            
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Rewards are for demonstration purposes only. In a real application, claiming a reward would deduct points from your balance.
              </AlertDescription>
            </Alert>
          </div>
          
          <div className="space-y-6">
            <Card className="card-shadow overflow-hidden">
              <div className="bg-charit-primary p-5">
                <h2 className="text-white text-xl font-semibold">Your CharitPoints</h2>
              </div>
              
              <div className="p-5">
                <div className="text-4xl font-bold mb-2 text-charit-primary">
                  {donor.charitPoints}
                </div>
                <p className="text-gray-600">
                  You earn 1 CharitPoint for every ₹1 you donate.
                </p>
                
                <div className="mt-4 pt-4 border-t">
                  <h3 className="font-semibold mb-2">Recent Activity</h3>
                  {donor.donations.length > 0 ? (
                    <div className="space-y-2">
                      {donor.donations.slice(0, 3).map((donation, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-600">Donation</span>
                          <span className="font-medium">+{donation.amount} points</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">No recent activity</p>
                  )}
                </div>
              </div>
            </Card>
            
            <Card className="card-shadow p-5">
              <h3 className="font-semibold mb-3">How It Works</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-start">
                  <span className="mr-2">1.</span>
                  <span>Make donations to earn CharitPoints</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">2.</span>
                  <span>Collect points with each donation (₹1 = 1 point)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">3.</span>
                  <span>Redeem your points for exclusive rewards</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">4.</span>
                  <span>The more you donate, the more rewards you can claim!</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;
