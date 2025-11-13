import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { MapPin, Link as LinkIcon, Mail, Users, Calendar, TrendingUp, Star, Share2, MoreHorizontal, Briefcase, Award } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { EventCard } from '../components/EventCard';

export function CompanyPage() {
  const companyPosts = [
    {
      author: {
        name: 'ExpoTech Solutions',
        title: 'Event Technology Company',
        avatar: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=200&h=200&fit=crop',
      },
      content: 'Excited to announce our new AI-powered event matching platform! Now connecting exhibitors with the perfect events for their business. 🚀',
      image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=800&h=400&fit=crop',
      likes: 342,
      comments: 67,
      shares: 45,
      timestamp: '2 days ago',
      tags: ['Innovation', 'AI', 'EventTech'],
    },
  ];

  const companyEvents = [
    {
      title: 'Global Tech Exhibition 2025',
      company: 'ExpoTech Solutions',
      date: 'March 15-17, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'Las Vegas Convention Center, NV',
      attendees: 1243,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      category: 'Technology',
      featured: true,
    },
  ];

  const team = [
    {
      name: 'Jennifer Williams',
      role: 'CEO & Founder',
      avatar: 'https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?w=200&h=200&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      avatar: 'https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=200&h=200&fit=crop',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Head of Events',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    },
    {
      name: 'David Park',
      role: 'Sales Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    },
  ];

  const services = [
    'Event Management Software',
    'Virtual Exhibition Platforms',
    'Booth Design & Setup',
    'Marketing & Promotion',
    'Analytics & Reporting',
    'Lead Generation Tools',
  ];

  const stats = [
    { label: 'Events Organized', value: '500+', icon: Calendar, color: 'bg-blue-100 text-blue-600' },
    { label: 'Active Clients', value: '1,200', icon: Users, color: 'bg-green-100 text-green-600' },
    { label: 'Team Members', value: '85', icon: Briefcase, color: 'bg-purple-100 text-purple-600' },
    { label: 'Customer Rating', value: '4.9/5', icon: Star, color: 'bg-yellow-100 text-yellow-600' },
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Cover Photo */}
      <Card className="overflow-hidden rounded-3xl shadow-lg mb-6 bg-[#f7f0e9]">
        <div
          className="h-64 bg-gradient-to-r from-[#5a416f] to-[#667b4e] relative"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=400&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 " />
        </div>

        {/* Company Info */}
        <div className="px-8 pb-6 ">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-20 relative z-10">
            <Avatar className="h-40 w-40 border-8 border-white shadow-xl rounded-2xl">
              <AvatarImage src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=400&fit=crop" />
              <AvatarFallback>ET</AvatarFallback>
            </Avatar>

            <div className="flex-1 ">
              <div className="bg-[#f7f0e9] backdrop-blur-sm rounded-2xl p-4 md:mt-0 ">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-black">ExpoTech Solutions</h1>
                      <Badge className="bg-[#5a416f] text-white rounded-full">
                        <Award className="mr-1 h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-3">Event Technology & Management Solutions</p>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>San Francisco, CA</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>5,432 followers</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Founded 2015</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f]/90">
                      <Users className="mr-2 h-4 w-4" />
                      Follow
                    </Button>
                    <Button variant="outline" className="rounded-xl">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-xl">
                      <MoreHorizontal className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, i) => (
          <Card key={i} className="p-5 rounded-2xl shadow-md bg-[#f7f0e9]">
            <div className="flex items-center gap-3 mb-2">
              <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="text-2xl text-black mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6">
          {/* About */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-3 text-black">About</h3>
            <p className="text-gray-600 mb-4">
              Leading provider of event technology solutions, helping organizers create memorable and successful exhibitions, trade shows, and conferences worldwide.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <LinkIcon className="h-4 w-4 text-[#63794c]" />
                <a href="#" className="text-[#63794c] hover:underline">expotech.com</a>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="h-4 w-4 text-[#63794c]" />
                <span>contact@expotech.com</span>
              </div>
            </div>
          </Card>

          {/* Services */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-4 text-black">Services</h3>
            <div className="space-y-2">
              {services.map((service, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-700">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#5a416f]" />
                  <span className="text-sm">{service}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Team */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-black">Team</h3>
              <Button variant="ghost" size="sm" className="text-[#63794c] rounded-xl">
                View all
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {team.map((member, i) => (
                <div key={i} className="text-center">
                  <Avatar className="h-16 w-16 mx-auto mb-2">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h4 className="text-sm text-black">{member.name}</h4>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6 ">
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="w-full rounded-2xl bg-white shadow-md p-1 bg-[#f7f0e9]">
              <TabsTrigger value="activity" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Activity
              </TabsTrigger>
              <TabsTrigger value="events" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Events
              </TabsTrigger>
              <TabsTrigger value="reviews" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Reviews
              </TabsTrigger>
            </TabsList>

            <TabsContent value="activity" className="mt-6 space-y-6">
              {companyPosts.map((post, index) => (
                <PostCard key={index} {...post} />
              ))}
            </TabsContent>

            <TabsContent value="events" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6">
                {companyEvents.map((event, index) => (
                  <EventCard key={index} {...event} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6 space-y-4 ">
              {[
                {
                  author: 'Sarah Mitchell',
                  avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
                  rating: 5,
                  comment: 'Outstanding service! ExpoTech helped us organize our best trade show yet. Highly professional team.',
                  date: '2 weeks ago',
                },
                {
                  author: 'Michael Chen',
                  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
                  rating: 5,
                  comment: 'Incredible technology platform. Made event management so much easier. Would definitely recommend!',
                  date: '1 month ago',
                },
              ].map((review, i) => (
                <Card key={i} className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
                  <div className="flex gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={review.avatar} />
                      <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-black">{review.author}</h4>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex gap-1 mb-3">
                        {Array.from({ length: review.rating }).map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
