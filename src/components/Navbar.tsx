import { Link } from "react-router-dom";
import { useCharitEase } from "@/context/CharitEaseContext";
import { CircleDollarSign } from "lucide-react";

const Navbar = () => {
  const { donor } = useCharitEase();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <CircleDollarSign className="w-6 h-6 text-charit-primary" />
            <span className="text-xl font-bold text-charit-dark">CharitEase</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-charit-primary transition-colors">
              Home
            </Link>
            <Link to="/ngo-form" className="text-gray-700 hover:text-charit-primary transition-colors">
              NGO Verification
            </Link>
            <Link to="/leaderboard" className="text-gray-700 hover:text-charit-primary transition-colors">
              Leaderboard
            </Link>
            <Link to="/rewards" className="text-gray-700 hover:text-charit-primary transition-colors">
              Rewards
            </Link>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center bg-charit-secondary/30 px-3 py-1 rounded-full">
              <CircleDollarSign className="w-4 h-4 text-charit-primary mr-1" />
              <span className="text-sm font-medium">{donor.charitPoints} Points</span>
            </div>
            
            <Link 
              to="/profile" 
              className="bg-charit-primary text-white px-3 py-1.5 rounded-md hover:bg-charit-primary/90 transition-colors"
            >
              Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile menu - bottom navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
        <div className="flex justify-around">
          <Link to="/" className="flex flex-col items-center text-xs">
            <CircleDollarSign className="w-5 h-5 text-gray-700 mb-1" />
            <span>Home</span>
          </Link>
          <Link to="/ngo-form" className="flex flex-col items-center text-xs">
            <svg className="w-5 h-5 text-gray-700 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Verify</span>
          </Link>
          <Link to="/leaderboard" className="flex flex-col items-center text-xs">
            <svg className="w-5 h-5 text-gray-700 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span>Leaders</span>
          </Link>
          <Link to="/rewards" className="flex flex-col items-center text-xs">
            <svg className="w-5 h-5 text-gray-700 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Rewards</span>
          </Link>
          <Link to="/profile" className="flex flex-col items-center text-xs">
            <svg className="w-5 h-5 text-gray-700 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Profile</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
