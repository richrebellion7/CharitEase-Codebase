
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCharitEase, NGO } from "@/context/CharitEaseContext";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface DonationModalProps {
  ngo: NGO;
  isOpen: boolean;
  onClose: () => void;
}

const DonationModal = ({ ngo, isOpen, onClose }: DonationModalProps) => {
  const { makeDonation } = useCharitEase();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [amount, setAmount] = useState<number>(100);
  const [processing, setProcessing] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [showPoints, setShowPoints] = useState<boolean>(false);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setAmount(isNaN(value) ? 0 : value);
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value);
  };

  const handleDonate = () => {
    // Validate amount
    if (amount < 50) {
      toast({
        title: "Invalid Amount",
        description: "Donation amount must be at least ₹50",
        variant: "destructive",
      });
      return;
    }

    setProcessing(true);

    // Simulate donation process
    setTimeout(() => {
      // Process donation
      makeDonation(ngo.id, amount);
      
      setProcessing(false);
      setShowSuccess(true);
      
      // Show points earned message after success message
      setTimeout(() => {
        setShowSuccess(false);
        setShowPoints(true);
      }, 2000);
    }, 1500);
  };

  const handleViewRewards = () => {
    onClose();
    navigate('/rewards');
  };

  const handleClose = () => {
    setShowSuccess(false);
    setShowPoints(false);
    setAmount(100);
    onClose();
    
    // Show success toast
    toast({
      title: "Thank You for Your Donation!",
      description: `You've donated ₹${amount} to ${ngo.name} and earned ${amount} CharitPoints.`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        {showPoints ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-charit-primary/20 flex items-center justify-center">
              <svg className="h-8 w-8 text-charit-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">You've earned {amount} CharitPoints!</h2>
            <p className="text-gray-600 mb-6">Redeem your points for exciting rewards.</p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={handleClose}>
                Close
              </Button>
              <Button 
                className="btn-primary" 
                onClick={handleViewRewards}
              >
                View Rewards
              </Button>
            </div>
          </div>
        ) : showSuccess ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">Thank You!</h2>
            <p className="text-gray-600">Your donation of ₹{amount} has been processed successfully.</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Make a Donation</DialogTitle>
              <DialogDescription>
                Support {ngo.name} by making a donation to their campaign "{ngo.campaignTitle}".
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Donation Amount (Min: ₹50)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
                  <Input
                    id="amount"
                    type="number"
                    min="50"
                    value={amount}
                    onChange={handleAmountChange}
                    className="pl-7 input-field"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => handleQuickAmount(100)}
                  className={`flex-1 ${amount === 100 ? 'border-charit-primary bg-charit-primary/10' : ''}`}
                >
                  ₹100
                </Button>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => handleQuickAmount(500)}
                  className={`flex-1 ${amount === 500 ? 'border-charit-primary bg-charit-primary/10' : ''}`}
                >
                  ₹500
                </Button>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => handleQuickAmount(1000)}
                  className={`flex-1 ${amount === 1000 ? 'border-charit-primary bg-charit-primary/10' : ''}`}
                >
                  ₹1000
                </Button>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => handleQuickAmount(5000)}
                  className={`flex-1 ${amount === 5000 ? 'border-charit-primary bg-charit-primary/10' : ''}`}
                >
                  ₹5000
                </Button>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Donation:</span>
                  <span className="font-medium">₹{amount}</span>
                </div>
                <div className="mb-4 flex justify-between text-sm">
                  <span className="text-gray-600">CharitPoints earned:</span>
                  <span className="font-medium text-charit-primary">{amount} points</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Total:</span>
                  <span>₹{amount}</span>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={onClose} disabled={processing}>
                  Cancel
                </Button>
                <Button 
                  className="btn-primary" 
                  onClick={handleDonate}
                  disabled={processing || amount < 50}
                >
                  {processing ? "Processing..." : "Donate Now"}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DonationModal;
