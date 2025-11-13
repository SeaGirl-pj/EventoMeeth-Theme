import { Sidebar } from '../components/Sidebar';
import { RightSidebar } from '../components/RightSidebar';
import { CreatePost } from '../components/CreatePost';
import { PostCard } from '../components/PostCard';
import { EventCard } from '../components/EventCard';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Sparkles } from 'lucide-react';

export function Home() {
  const posts = [
    {
      author: {
        name: 'Jennifer Williams',
        title: 'Senior Event Manager @ TechExpo Global',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop',
      },
      content:
        "Just wrapped up an incredible 3-day exhibition in Dubai! 🎉 Over 5,000 attendees, 200+ exhibitors, and countless valuable connections made. The future of event technology is truly exciting. Special thanks to our amazing team and all the participants who made this possible!",
      image: 'https://images.unsplash.com/photo-1762028892701-692dc360db08?w=800&h=400&fit=crop',
      likes: 234,
      comments: 45,
      shares: 23,
      timestamp: '2 hours ago',
      tags: ['TechExpo', 'Dubai', 'EventSuccess'],
    },
    {
      author: {
        name: 'Marcus Thompson',
        title: 'Trade Show Director @ Global Events Inc',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      },
      content:
        "Looking for booth designers who specialize in sustainable exhibition stands. We're planning a major green initiative for our upcoming trade shows in 2025. If you have experience with eco-friendly materials and innovative designs, let's connect!",
      likes: 156,
      comments: 38,
      shares: 17,
      timestamp: '5 hours ago',
      tags: ['SustainableEvents', 'BoothDesign', 'Hiring'],
    },
    {
      author: {
        name: 'Rachel Kim',
        title: 'Exhibition Coordinator @ ExpoWorld',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop',
      },
      content:
        "Great networking session at the Event Industry Conference today! Met so many passionate professionals who are pushing the boundaries of what's possible in our industry. The panel discussion on hybrid events was particularly insightful.",
      image: 'https://images.unsplash.com/photo-1571645163064-77faa9676a46?w=800&h=400&fit=crop',
      likes: 189,
      comments: 29,
      shares: 12,
      timestamp: '8 hours ago',
      tags: ['Networking', 'HybridEvents', 'Conference'],
    },
  ];

  const upcomingEvents = [
    {
      title: 'Global Tech Exhibition 2025',
      company: 'TechExpo International',
      date: 'March 15-17, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'Las Vegas Convention Center, NV',
      attendees: 1243,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      category: 'Technology',
      featured: true,
    },
    {
      title: 'International Trade Show Summit',
      company: 'Global Events Ltd',
      date: 'April 2-4, 2025',
      time: '10:00 AM - 7:00 PM',
      location: 'ExCeL London, UK',
      attendees: 856,
      image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=600&h=400&fit=crop',
      category: 'Business',
      featured: false,
    },
    {
      title: 'Event Marketing & Networking Expo',
      company: 'ExpoWorld Inc',
      date: 'April 20-21, 2025',
      time: '8:00 AM - 5:00 PM',
      location: 'Dubai World Trade Centre, UAE',
      attendees: 2105,
      image: 'https://images.unsplash.com/photo-1762028892701-692dc360db08?w=600&h=400&fit=crop',
      category: 'Marketing',
      featured: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-6 text-white justify-center items-center">
      <div className="flex gap-6">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 max-w-3xl mx-auto lg:mx-0">
          {/* Welcome Banner */}
          <Card className="p-6 rounded-2xl shadow-md mb-6 bg-gradient-to-br from-[#5a416f] to-[#63794c] text-white">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="h-6 w-6" />
              <h2>Welcome back, Alex!</h2>
            </div>
            <p className="text-white/90">
              You have 8 new connection requests and 3 upcoming events this week.
            </p>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="feed" className="mb-6  ">
            <TabsList className="grid w-full grid-cols-2 rounded-2xl bg-white shadow-md p-1 bg-[#f7f0e9]">
              <TabsTrigger value="feed" className="rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Feed
              </TabsTrigger>
              <TabsTrigger value="events" className="rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Upcoming Events
              </TabsTrigger>
            </TabsList>

            <TabsContent value="feed" className="mt-6 space-y-6">
              <CreatePost/>
              {posts.map((post, index) => (
                <PostCard key={index} {...post} />
              ))}
            </TabsContent>

            <TabsContent value="events" className="mt-6 ">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingEvents.map((event, index) => (
                  <EventCard key={index} {...event} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </main>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>
    </div>
  );
}
