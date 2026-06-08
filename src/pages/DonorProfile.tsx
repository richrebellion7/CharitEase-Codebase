
import { useState, useEffect } from "react";
import { useCharitEase } from "@/context/CharitEaseContext";
import Navbar from "@/components/Navbar";
import { CircleDollarSign, Bell, Download, Heart, Sparkles, Award, Camera, Play, AlertCircle, TrendingUp, Users, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

const DonorProfile = () => {
  const { donor, ngos, rewards, generateImpactStory } = useCharitEase();
  const [impactStory, setImpactStory] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);

  // Calculate statistics
  const totalDonated = donor.donations.reduce((sum, donation) => sum + donation.amount, 0);
  const causesSupported = new Set(
    donor.donations.map((donation) => {
      const ngo = ngos.find((n) => n.id === donation.ngoId);
      return ngo ? ngo.cause : "";
    }).filter(Boolean)
  );

  // Sort donations by date (most recent first)
  const sortedDonations = [...donor.donations].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Mock notifications
  const notifications = [
    {
      id: 1,
      message: "Hope Animal Shelter just shared a video of the new kennels you helped build!",
      type: "update",
      time: "2 hours ago",
      isNew: true
    },
    {
      id: 2,
      message: "Clean Earth Foundation reached 100% of their beach cleanup goal!",
      type: "milestone",
      time: "1 day ago",
      isNew: true
    },
    {
      id: 3,
      message: "Your impact story is ready to view and share",
      type: "story",
      time: "3 days ago",
      isNew: false
    }
  ];

  // Mock suggested campaigns
  const suggestedCampaigns = [
    {
      id: '4',
      name: 'Green Schools Initiative',
      cause: 'Environment',
      target: 80000,
      raised: 35000,
      tag: 'Similar to your last donation',
      urgent: false,
      imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09'
    },
    {
      id: '5',
      name: 'Emergency Food Relief',
      cause: 'Hunger',
      target: 25000,
      raised: 8000,
      tag: 'Urgent Cause',
      urgent: true,
      imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433'
    }
  ];

  // Generate impact story with celebration
  const handleGenerateStory = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const story = generateImpactStory();
      setImpactStory(story);
      setIsGenerating(false);
      setShowCelebration(true);
      
      // Hide celebration after 3 seconds
      setTimeout(() => setShowCelebration(false), 3000);
    }, 1500);
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-charit-light via-white to-charit-secondary/10 pb-16 md:pb-0">
      <Navbar />

      {/* Celebration Animation */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="animate-pulse-soft text-6xl">🎉✨🌟</div>
        </div>
      )}

      {/* Real-Time Notifications Banner */}
      <div className="bg-gradient-to-r from-charit-primary to-charit-secondary p-3">
        <div className="container-custom flex items-center justify-between text-white">
          <div className="flex items-center space-x-3">
            <Bell className="w-5 h-5 animate-pulse" />
            <span className="text-sm font-medium">
              {notifications.filter(n => n.isNew).length} new updates from your supported causes
            </span>
          </div>
          <Badge variant="secondary" className="bg-white/20 text-white">
            View All
          </Badge>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* All-in-One Snapshot Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="card-shadow overflow-hidden border-0 bg-gradient-to-br from-white to-charit-primary/5">
              <div className="bg-gradient-to-r from-charit-primary to-charit-secondary p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-8 -translate-x-8" />
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Heart className="w-6 h-6" />
                    <h1 className="text-xl font-bold">Your Impact Center</h1>
                  </div>
                  <p className="text-charit-light/90">{donor.name}</p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* CharitPoints with Progress */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-600 font-medium">CharitPoints</span>
                    <div className="flex items-center text-2xl font-bold text-charit-primary">
                      <CircleDollarSign className="w-6 h-6 mr-1" />
                      {donor.charitPoints}
                    </div>
                  </div>
                  <Progress value={Math.min(donor.charitPoints / 50, 100)} className="h-3" />
                  <p className="text-xs text-gray-500 mt-1">Next reward at 5,000 points</p>
                </div>

                {/* Impact Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-charit-primary/5 rounded-lg">
                    <div className="text-2xl font-bold text-charit-primary">₹{totalDonated.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Total Donated</div>
                  </div>
                  <div className="text-center p-3 bg-charit-accent/10 rounded-lg">
                    <div className="text-2xl font-bold text-charit-accent">{causesSupported.size}</div>
                    <div className="text-xs text-gray-600">Causes Supported</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{donor.donations.length}</div>
                    <div className="text-xs text-gray-600">Donations Made</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">12</div>
                    <div className="text-xs text-gray-600">Lives Impacted</div>
                  </div>
                </div>

                {/* Supported Causes */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center">
                    <Award className="w-4 h-4 mr-2 text-charit-primary" />
                    Your Causes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(causesSupported).map((cause) => (
                      <Badge key={cause} variant="secondary" className="bg-charit-primary/10 text-charit-primary hover:bg-charit-primary/20">
                        {cause}
                      </Badge>
                    ))}
                    {causesSupported.size === 0 && (
                      <p className="text-gray-500 text-sm">Start your journey today!</p>
                    )}
                  </div>
                </div>

                {/* Generate Impact Story - Highlighted */}
                <div className="bg-gradient-to-r from-charit-accent/10 to-charit-primary/10 p-4 rounded-lg border border-charit-accent/20">
                  <div className="flex items-center mb-2">
                    <Sparkles className="w-5 h-5 text-charit-accent mr-2" />
                    <h3 className="font-semibold text-charit-dark">Your Impact Story</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    See the beautiful story of your giving journey
                  </p>
                  <Button 
                    className="w-full bg-gradient-to-r from-charit-accent to-charit-primary hover:from-charit-accent/90 hover:to-charit-primary/90 text-white"
                    onClick={handleGenerateStory}
                    disabled={isGenerating || donor.donations.length === 0}
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                        Creating Magic...
                      </>
                    ) : (
                      <>
                        <Heart className="w-4 h-4 mr-2" />
                        Generate My Story
                      </>
                    )}
                  </Button>

                  {impactStory && (
                    <div className="mt-4 p-4 bg-white rounded-lg border border-charit-primary/20">
                      <p className="text-gray-700 italic leading-relaxed">{impactStory}</p>
                      <div className="flex justify-between items-center mt-3">
                        <Badge variant="outline" className="text-charit-primary border-charit-primary">
                          Share Your Story
                        </Badge>
                        <span className="text-xs text-gray-500">Generated just now</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Tax Benefit Access */}
            <Card className="card-shadow border-0">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Download className="w-5 h-5 mr-2 text-charit-primary" />
                  Tax Benefits
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-green-800 font-semibold">₹{Math.floor(totalDonated * 0.8).toLocaleString()}</div>
                  <div className="text-green-600 text-sm">Tax Deduction (80G)</div>
                </div>
                <Button variant="outline" className="w-full" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipts
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="impact-feed" className="space-y-6">
              <TabsList className="grid grid-cols-3 mb-6 bg-white shadow-sm">
                <TabsTrigger value="impact-feed" className="data-[state=active]:bg-charit-primary data-[state=active]:text-white">
                  Impact Feed
                </TabsTrigger>
                <TabsTrigger value="suggestions" className="data-[state=active]:bg-charit-primary data-[state=active]:text-white">
                  Smart Suggestions
                </TabsTrigger>
                <TabsTrigger value="rewards" className="data-[state=active]:bg-charit-primary data-[state=active]:text-white">
                  Rewards ({rewards.length})
                </TabsTrigger>
              </TabsList>
              
              {/* Impact Feed Section */}
              <TabsContent value="impact-feed" className="space-y-6">
                {/* Live Updates */}
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-charit-dark flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-charit-primary" />
                    Live Impact Updates
                  </h2>
                  
                  {notifications.map((notification) => (
                    <Card key={notification.id} className={`card-shadow border-l-4 ${
                      notification.type === 'milestone' ? 'border-l-green-500 bg-green-50/30' :
                      notification.type === 'update' ? 'border-l-blue-500 bg-blue-50/30' :
                      'border-l-purple-500 bg-purple-50/30'
                    }`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-gray-800 mb-1">{notification.message}</p>
                            <p className="text-xs text-gray-500">{notification.time}</p>
                          </div>
                          {notification.isNew && (
                            <Badge variant="secondary" className="bg-charit-accent text-white text-xs">
                              New
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Donation History with Visual Impact */}
                <div>
                  <h2 className="text-xl font-bold text-charit-dark mb-4 flex items-center">
                    <Camera className="w-5 h-5 mr-2 text-charit-primary" />
                    Your Donation Journey
                  </h2>
                  
                  {donor.donations.length > 0 ? (
                    <div className="space-y-4">
                      {sortedDonations.map((donation) => {
                        const ngo = ngos.find((n) => n.id === donation.ngoId);
                        const progress = ngo ? (ngo.raised / ngo.target) * 100 : 0;
                        
                        return (
                          <Card key={donation.id} className="card-shadow hover:shadow-lg transition-all duration-300 border-0">
                            <CardContent className="p-0">
                              <div className="flex">
                                {/* Visual Thumbnail */}
                                <div className="w-24 h-24 relative overflow-hidden rounded-l-lg">
                                  <img 
                                    src={ngo?.imageUrl || 'https://images.unsplash.com/photo-1559027615-cd4628902d4a'} 
                                    alt={ngo?.name}
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                    <Play className="w-6 h-6 text-white" />
                                  </div>
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1 p-4">
                                  <div className="flex justify-between items-start mb-2">
                                    <div>
                                      <Link 
                                        to={`/campaign/${donation.ngoId}`}
                                        className="font-semibold text-charit-dark hover:text-charit-primary transition-colors"
                                      >
                                        {ngo?.name || "Unknown Organization"}
                                      </Link>
                                      <div className="flex items-center text-sm text-gray-500 mt-1">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {ngo?.location} • {formatDate(donation.date)}
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="font-bold text-charit-primary text-lg">₹{donation.amount.toLocaleString()}</div>
                                      <div className="text-xs text-charit-accent flex items-center justify-end">
                                        <CircleDollarSign className="w-3 h-3 mr-0.5" />
                                        +{donation.amount} points
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {/* Progress Bar */}
                                  <div className="mb-2">
                                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                                      <span>Campaign Progress</span>
                                      <span>{progress.toFixed(1)}% funded</span>
                                    </div>
                                    <Progress value={progress} className="h-2" />
                                  </div>
                                  
                                  {/* Impact Milestone */}
                                  {progress >= 100 && (
                                    <Badge className="bg-green-100 text-green-800 text-xs">
                                      🎉 Goal Achieved!
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  ) : (
                    <Card className="card-shadow text-center p-8">
                      <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">Your giving journey starts here</p>
                      <Link to="/" className="btn-primary">
                        Explore Campaigns
                      </Link>
                    </Card>
                  )}
                </div>
              </TabsContent>
              
              {/* Smart Suggestions Panel */}
              <TabsContent value="suggestions" className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-charit-dark mb-4 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2 text-charit-primary" />
                    Recommended For You
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {suggestedCampaigns.map((campaign) => (
                      <Card key={campaign.id} className="card-shadow hover:shadow-lg transition-all duration-300 border-0 overflow-hidden">
                        <div className="relative">
                          <img 
                            src={campaign.imageUrl}
                            alt={campaign.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-3 right-3">
                            <Badge 
                              className={`${
                                campaign.urgent 
                                  ? 'bg-red-500 text-white animate-pulse' 
                                  : 'bg-charit-primary text-white'
                              }`}
                            >
                              {campaign.tag}
                            </Badge>
                          </div>
                          {campaign.urgent && (
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-red-500 text-white">
                                <AlertCircle className="w-3 h-3 mr-1" />
                                Urgent
                              </Badge>
                            </div>
                          )}
                        </div>
                        
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-charit-dark mb-2">{campaign.name}</h3>
                          <Badge variant="outline" className="mb-3 text-xs">
                            {campaign.cause}
                          </Badge>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Raised</span>
                              <span className="font-medium">₹{campaign.raised.toLocaleString()} of ₹{campaign.target.toLocaleString()}</span>
                            </div>
                            <Progress value={(campaign.raised / campaign.target) * 100} className="h-2" />
                          </div>
                          
                          <Link to={`/campaign/${campaign.id}`}>
                            <Button className="w-full btn-primary">
                              <Heart className="w-4 h-4 mr-2" />
                              Support This Cause
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              {/* Rewards Section */}
              <TabsContent value="rewards">
                <div>
                  <h2 className="text-xl font-bold text-charit-dark mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-charit-primary" />
                    Your Rewards
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {rewards.map((reward) => (
                      <Card key={reward.id} className="card-shadow overflow-hidden border-0">
                        <div 
                          className="h-32 bg-cover bg-center" 
                          style={{ backgroundImage: `url(${reward.imageUrl})` }}
                        />
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-sm">{reward.name}</h3>
                            <Badge className="bg-charit-primary/10 text-charit-primary text-xs">
                              <CircleDollarSign className="w-3 h-3 mr-0.5" />
                              {reward.pointsCost}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-xs mb-4">{reward.description}</p>
                          <Button 
                            className={`w-full text-xs ${
                              donor.charitPoints >= reward.pointsCost
                                ? "btn-primary"
                                : "bg-gray-200 text-gray-500 cursor-not-allowed"
                            }`}
                            disabled={donor.charitPoints < reward.pointsCost}
                            size="sm"
                          >
                            {donor.charitPoints >= reward.pointsCost ? "Redeem Now" : "Not Enough Points"}
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorProfile;
