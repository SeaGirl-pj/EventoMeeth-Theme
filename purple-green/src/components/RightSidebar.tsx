import { Card } from './ui/card';
import { SuggestedConnection } from './SuggestedConnection';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function RightSidebar() {
  const suggestedConnections = [
    {
      name: 'Sarah Mitchell',
      title: 'Exhibition Director',
      company: 'Global Events Ltd',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      mutualConnections: 12,
    },
    {
      name: 'Michael Chen',
      title: 'Trade Show Manager',
      company: 'ExpoWorld Inc',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      mutualConnections: 8,
    },
    {
      name: 'Emily Rodriguez',
      title: 'Events Coordinator',
      company: 'MeetHub Solutions',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      mutualConnections: 15,
    },
  ];

  const trendingTopics = [
    { tag: 'TechExpo2025', posts: 234 },
    { tag: 'EventMarketing', posts: 156 },
    { tag: 'TradeShowTips', posts: 189 },
    { tag: 'NetworkingSuccess', posts: 142 },
    { tag: 'ExhibitionDesign', posts: 98 },
  ];

  return (
    <aside className="hidden xl:block w-80 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto space-y-6 ">
      {/* Suggested Connections */}
      <Card className="p-5 rounded-2xl shadow-md bg-[#f7f0e9]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-black">Suggested Connections</h3>
          <Button variant="ghost" size="sm" className="text-[#63794c] rounded-full p-0 h-auto hover:text-[#f7f0e9]">
            See all
          </Button>
        </div>
        <div className="space-y-3">
          {suggestedConnections.map((connection) => (
            <SuggestedConnection key={connection.name} {...connection} />
          ))}
        </div>
      </Card>

      {/* Trending Topics */}
      <Card className="p-5 rounded-2xl shadow-md bg-[#f7f0e9]">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-5 w-5 text-[#63794c]" />
          <h3 className="text-black">Trending Topics</h3>
        </div>
        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <button
              key={topic.tag}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">#{index + 1}</span>
                  <h4 className="text-sm text-black group-hover:text-[#657b4e] transition-colors">
                    #{topic.tag}
                  </h4>
                </div>
                <p className="text-xs text-gray-400 mt-1">{topic.posts} posts</p>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#657b4e] transition-colors" />
            </button>
          ))}
        </div>
      </Card>

      {/* Premium Banner */}
      <Card className="p-5 rounded-2xl shadow-md bg-gradient-to-br from-[#5a416f] to-[#63794c] text-white">
        <h3 className="mb-2">Upgrade to Premium</h3>
        <p className="text-sm text-white/90 mb-4">
          Get unlimited access to exclusive events, advanced networking tools, and more.
        </p>
        <Button className="w-full rounded-xl bg-white text-[#63794c] hover:bg-gray-100">
          Learn More
        </Button>
      </Card>
    </aside>
  );
}
