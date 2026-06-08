import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CharitEaseProvider } from "@/context/CharitEaseContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import NGOCampaign from "./pages/NGOCampaign";
import DonorProfile from "./pages/DonorProfile";
import Leaderboard from "./pages/Leaderboard";
import Rewards from "./pages/Rewards";
import NGOForm from "@/components/NGOForm";
import NGOOnboarding from "@/components/NGOOnboarding";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CharitEaseProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/campaign/:id" element={<NGOCampaign />} />
            <Route path="/profile" element={<DonorProfile />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/ngo-form" element={<NGOOnboarding />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CharitEaseProvider>
  </QueryClientProvider>
);

export default App;
