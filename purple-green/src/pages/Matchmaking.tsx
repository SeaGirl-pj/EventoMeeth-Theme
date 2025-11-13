import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Sparkles, X, Heart, MapPin, Briefcase, Target, TrendingUp, Users, MessageSquare } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function Matchmaking() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const matches = [
    {
      id: 1,
      type: 'person',
      name: 'Sarah Mitchell',
      title: 'Exhibition Director @ Global Events Ltd',
      avatar: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?w=400&h=400&fit=crop',
      location: 'London, UK',
      matchScore: 95,
      commonInterests: ['Technology', 'Sustainability', 'Event Marketing'],
      mutualConnections: 12,
      bio: 'Passionate about creating sustainable event experiences. 10+ years in the exhibition industry. Looking to connect with innovative event tech providers.',
      stats: {
        events: 45,
        connections: 892,
        posts: 156,
      },
    },
    {
      id: 2,
      type: 'person',
      name: 'Michael Chen',
      title: 'Trade Show Manager @ ExpoWorld Inc',
      avatar: 'https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=400&h=400&fit=crop',
      location: 'Singapore',
      matchScore: 92,
      commonInterests: ['Business Development', 'Technology', 'Networking'],
      mutualConnections: 8,
      bio: 'Connecting businesses through world-class trade shows. Specialized in B2B events and international exhibitions.',
      stats: {
        events: 32,
        connections: 654,
        posts: 98,
      },
    },
    {
      id: 3,
      type: 'company',
      name: 'EventTech Solutions',
      title: 'Event Technology & Software',
      avatar: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=400&fit=crop',
      location: 'San Francisco, CA',
      matchScore: 88,
      commonInterests: ['Technology', 'Innovation', 'Event Management'],
      mutualConnections: 15,
      bio: 'Leading provider of event management software and virtual exhibition platforms. Helping organizers create memorable experiences.',
      stats: {
        events: 120,
        connections: 2340,
        posts: 234,
      },
    },
  ];

  const currentMatch = matches[currentIndex];

  const handlePass = () => {
    if (currentIndex < matches.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleLike = () => {
    if (currentIndex < matches.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const savedMatches = [
    {
      name: 'Emma Wilson',
      title: 'Event Planner @ MeetHub',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      matchScore: 91,
    },
    {
      name: 'James Rodriguez',
      title: 'Marketing Director @ ExpoMasters',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      matchScore: 87,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl ">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2 ">
          <Sparkles className="h-6 w-6 text-[#63794c]" />
          <h1 className="text-black">AI Matchmaking</h1>
        </div>
        <p className="text-gray-500">Discover perfect connections based on your interests and goals</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 ">
        {/* Main Matchmaking Card */}
        <div className="lg:col-span-8 ">
          <Card className="rounded-3xl shadow-2xl overflow-hidden bg-[#f7f0e9]">
            {currentMatch ? (
              <>
                {/* Profile Image */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={currentMatch.avatar}
                    alt={currentMatch.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Match Score Badge */}
                  <div className="absolute top-6 right-6">
                    <div className="bg-white rounded-2xl p-4 shadow-lg">
                      <div className="text-center">
                        <div className="text-3xl text-[#63794c] mb-1">{currentMatch.matchScore}%</div>
                        <div className="text-xs text-gray-600">Match</div>
                      </div>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-6 left-6">
                    <Badge className="bg-[#5a416f] text-white rounded-full px-4 py-2">
                      {currentMatch.type === 'person' ? 'Professional' : 'Company'}
                    </Badge>
                  </div>

                  {/* Basic Info */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h2 className="mb-2">{currentMatch.name}</h2>
                    <p className="text-white/90 mb-3">{currentMatch.title}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {currentMatch.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {currentMatch.mutualConnections} mutual
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="p-8">
                  <div className="mb-6">
                    <h3 className="mb-3 text-black">About</h3>
                    <p className="text-gray-600">{currentMatch.bio}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="mb-3 text-black">Common Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {currentMatch.commonInterests.map((interest, i) => (
                        <Badge key={i} variant="secondary" className="rounded-full bg-[#5a416f]/10 text-[#63794c]">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-gray-50">
                    <div className="text-center">
                      <div className="text-2xl text-black mb-1">{currentMatch.stats.events}</div>
                      <div className="text-sm text-gray-600">Events</div>
                    </div>
                    <div className="text-center border-x border-gray-200">
                      <div className="text-2xl text-black mb-1">{currentMatch.stats.connections}</div>
                      <div className="text-sm text-gray-600">Connections</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl text-black mb-1">{currentMatch.stats.posts}</div>
                      <div className="text-sm text-gray-600">Posts</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 mt-8">
                    <Button
                      onClick={handlePass}
                      variant="outline"
                      size="lg"
                      className="flex-1 rounded-2xl h-14 border-2"
                    >
                      <X className="mr-2 h-6 w-6" />
                      Pass
                    </Button>
                    <Button
                      onClick={handleLike}
                      size="lg"
                      className="flex-1 rounded-2xl h-14 bg-[#5a416f] text-white hover:bg-[#5a416f]"
                    >
                      <Heart className="mr-2 h-6 w-6" />
                      Connect
                    </Button>
                  </div>

                  <div className="text-center mt-4">
                    <p className="text-sm text-gray-500">
                      {currentIndex + 1} of {matches.length} suggestions
                    </p>
                    <Progress value={((currentIndex + 1) / matches.length) * 100} className="mt-2 h-2" />
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 text-center">
                <Sparkles className="h-16 w-16 text-[#63794c] mx-auto mb-4" />
                <h3 className="mb-2 text-black">No more suggestions</h3>
                <p className="text-gray-600 mb-6">Check back tomorrow for new matches!</p>
                <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f]/90">
                  Review Saved Matches
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Match Quality */}
          <Card className="p-6  rounded-2xl shadow-md bg-gradient-to-br from-[#5a416f] to-[#63794c] text-white">
            <Sparkles className="h-8 w-8 mb-3" />
            <h3 className="mb-2">How Matching Works</h3>
            <p className="text-sm text-white/90 mb-4">
              Our AI analyzes your profile, interests, and goals to find the best connections for you.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="text-white/90">Professional background</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="text-white/90">Shared interests</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="text-white/90">Mutual connections</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-white" />
                <span className="text-white/90">Activity patterns</span>
              </div>
            </div>
          </Card>

          {/* Saved Matches */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-4 text-black">Saved Matches</h3>
            <div className="space-y-3">
              {savedMatches.map((match, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={match.avatar} />
                    <AvatarFallback>{match.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm text-black truncate">{match.name}</h4>
                    <p className="text-xs text-gray-500 truncate">{match.title}</p>
                  </div>
                  <Badge variant="secondary" className="bg-[#5a416f]/10 text-[#63794c] rounded-full">
                    {match.matchScore}%
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 rounded-xl">
              View All
            </Button>
          </Card>

          {/* Stats */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-4 text-black">Your Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-[#5a416f] flex items-center justify-center">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Connections Made</div>
                    <div className="text-black">24</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Messages Sent</div>
                    <div className="text-black">156</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Match Rate</div>
                    <div className="text-black">78%</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
