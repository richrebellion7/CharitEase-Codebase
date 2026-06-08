
import { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface NGO {
  id: string;
  name: string;
  cause: string;
  location: string;
  campaignTitle: string;
  target: number;
  raised: number;
  description: string;
  imageUrl: string;
}

export interface Donor {
  id: string;
  name: string;
  charitPoints: number;
  donations: Donation[];
}

export interface Donation {
  id: string;
  ngoId: string;
  amount: number;
  date: string;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  imageUrl: string;
}

// Mock data
const mockNGOs: NGO[] = [
  {
    id: '1',
    name: 'Clean Earth Foundation',
    cause: 'Environment',
    location: 'Mumbai',
    campaignTitle: 'Beach Cleanup Drive',
    target: 50000,
    raised: 7500,
    description: 'Help us clean Mumbai beaches and protect marine life by removing plastic waste and raising awareness about plastic pollution.',
    imageUrl: 'https://images.unsplash.com/photo-1596237563267-84ffd99c80e1',
  },
  {
    id: '2',
    name: 'Bright Future Society',
    cause: 'Education',
    location: 'Delhi',
    campaignTitle: 'Digital Classroom Project',
    target: 75000,
    raised: 45000,
    description: 'Providing underprivileged children with access to digital learning tools and internet connectivity.',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b',
  },
  {
    id: '3',
    name: 'Hope Animal Shelter',
    cause: 'Animal Welfare',
    location: 'Bengaluru',
    campaignTitle: 'Rescue and Rehabilitation',
    target: 60000,
    raised: 22000,
    description: 'Supporting stray animals with food, shelter, healthcare, and finding them permanent loving homes.',
    imageUrl: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42',
  },
];

const mockRewards: Reward[] = [
  {
    id: '1',
    name: '10% Off at Green Café',
    description: 'Get 10% off on any order at participating Green Café locations.',
    pointsCost: 500,
    imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348',
  },
  {
    id: '2',
    name: 'Eco-Friendly Tote Bag',
    description: 'Receive a stylish, sustainable tote bag made from recycled materials.',
    pointsCost: 1000,
    imageUrl: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887',
  },
  {
    id: '3',
    name: 'Tree Planted in Your Name',
    description: 'We will plant a tree in your name and send you the certificate.',
    pointsCost: 2000,
    imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86',
  },
];

// Initialize donor data
const initialDonor: Donor = {
  id: '1',
  name: 'Guest User',
  charitPoints: 0,
  donations: [],
};

// Create context
interface CharitEaseContextType {
  ngos: NGO[];
  addNGO: (ngo: Omit<NGO, 'id' | 'raised'>) => void;
  donor: Donor;
  makeDonation: (ngoId: string, amount: number) => void;
  rewards: Reward[];
  leaderboard: Donor[];
  generateImpactStory: () => string;
}

const CharitEaseContext = createContext<CharitEaseContextType | undefined>(undefined);

// Provider component
export const CharitEaseProvider = ({ children }: { children: ReactNode }) => {
  const [ngos, setNGOs] = useState<NGO[]>(mockNGOs);
  const [donor, setDonor] = useState<Donor>(initialDonor);
  const [rewards] = useState<Reward[]>(mockRewards);

  // Mock leaderboard
  const [leaderboard, setLeaderboard] = useState<Donor[]>([
    { id: '2', name: 'Rahul Sharma', charitPoints: 12500, donations: [] },
    { id: '3', name: 'Priya Patel', charitPoints: 8300, donations: [] },
    { id: '4', name: 'Amit Singh', charitPoints: 5200, donations: [] },
    { id: '5', name: 'Ananya Gupta', charitPoints: 3800, donations: [] },
    { id: '6', name: 'Vikram Joshi', charitPoints: 2650, donations: [] },
  ]);

  // Add a new NGO
  const addNGO = (ngoData: Omit<NGO, 'id' | 'raised'>) => {
    const newNGO: NGO = {
      ...ngoData,
      id: (ngos.length + 1).toString(),
      raised: 0,
    };
    setNGOs([...ngos, newNGO]);
  };

  // Make a donation
  const makeDonation = (ngoId: string, amount: number) => {
    // Update NGO raised amount
    const updatedNGOs = ngos.map((ngo) => {
      if (ngo.id === ngoId) {
        return { ...ngo, raised: ngo.raised + amount };
      }
      return ngo;
    });
    setNGOs(updatedNGOs);

    // Update donor's donations and CharitPoints
    const newDonation: Donation = {
      id: (donor.donations.length + 1).toString(),
      ngoId,
      amount,
      date: new Date().toISOString(),
    };

    const updatedDonor: Donor = {
      ...donor,
      charitPoints: donor.charitPoints + amount,
      donations: [...donor.donations, newDonation],
    };
    setDonor(updatedDonor);

    // Update leaderboard if necessary
    updateLeaderboard(updatedDonor);
  };

  // Update leaderboard
  const updateLeaderboard = (updatedDonor: Donor) => {
    // Add current donor to leaderboard if not already there
    const donorInLeaderboard = leaderboard.some((d) => d.id === updatedDonor.id);
    let newLeaderboard = [...leaderboard];
    
    if (!donorInLeaderboard) {
      newLeaderboard.push(updatedDonor);
    } else {
      newLeaderboard = newLeaderboard.map((d) => 
        d.id === updatedDonor.id ? updatedDonor : d
      );
    }

    // Sort leaderboard by CharitPoints
    newLeaderboard.sort((a, b) => b.charitPoints - a.charitPoints);
    setLeaderboard(newLeaderboard);
  };

  // Generate impact story
  const generateImpactStory = () => {
    if (donor.donations.length === 0) {
      return "Start your giving journey today and make a positive impact!";
    }

    const totalDonated = donor.donations.reduce((sum, donation) => sum + donation.amount, 0);
    const causes = new Set<string>();
    
    donor.donations.forEach((donation) => {
      const ngo = ngos.find((n) => n.id === donation.ngoId);
      if (ngo) {
        causes.add(ngo.cause);
      }
    });

    const causesStr = Array.from(causes).join(", ");
    
    return `Your donations of ₹${totalDonated} have made a meaningful impact across ${causes.size} cause${causes.size > 1 ? 's' : ''}: ${causesStr}. Thanks to your generosity, NGOs can continue their vital work in these areas. You've earned ${donor.charitPoints} CharitPoints along the way, reflecting your commitment to positive change.`;
  };

  return (
    <CharitEaseContext.Provider
      value={{
        ngos,
        addNGO,
        donor,
        makeDonation,
        rewards,
        leaderboard,
        generateImpactStory,
      }}
    >
      {children}
    </CharitEaseContext.Provider>
  );
};

// Custom hook for using the context
export const useCharitEase = () => {
  const context = useContext(CharitEaseContext);
  if (!context) {
    throw new Error('useCharitEase must be used within a CharitEaseProvider');
  }
  return context;
};
