import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { MapPin, Briefcase, Calendar, Link as LinkIcon, Mail, Edit, UserPlus, MessageSquare, MoreHorizontal, Award, Users, TrendingUp } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { EventCard } from '../components/EventCard';

export function Profile() {
  const userPosts = [
    {
      author: {
        name: 'Alex Johnson',
        title: 'Event Manager @ ExpoTech',
        avatar: 'https://images.unsplash.com/photo-1762341116674-784c5dbedeb1?w=200&h=200&fit=crop',
      },
      content: 'Excited to announce our new partnership with leading exhibition centers across Europe! This will enable us to deliver even better experiences to our clients. 🎉',
      likes: 89,
      comments: 12,
      shares: 5,
      timestamp: '1 day ago',
      tags: ['Partnership', 'Growth', 'ExpoTech'],
    },
  ];

  const attendedEvents = [
    {
      title: 'Digital Marketing Expo',
      company: 'MarketPro Events',
      date: 'Feb 10-12, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'NYC Convention Center',
      attendees: 850,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      category: 'Marketing',
      featured: false,
    },
  ];

  const skills = [
    'Event Planning',
    'Project Management',
    'Vendor Relations',
    'Budget Management',
    'Team Leadership',
    'Marketing Strategy',
    'Client Relations',
    'Exhibition Design',
  ];

  const experiences = [
    {
      title: 'Event Manager',
      company: 'ExpoTech',
      period: '2022 - Present',
      description: 'Leading event planning and execution for major tech exhibitions',
    },
    {
      title: 'Exhibition Coordinator',
      company: 'Global Events Inc',
      period: '2019 - 2022',
      description: 'Coordinated logistics for international trade shows',
    },
  ];

  const stats = [
    { label: 'Profile Views', value: '1,234', trend: '+12%', icon: TrendingUp },
    { label: 'Post Engagements', value: '567', trend: '+8%', icon: Users },
    { label: 'Events Attended', value: '28', trend: '+3', icon: Calendar },
  ];

  return (
    
    <div className="container mx-auto px-4 py-6 max-w-6xl bg-gradient-to-r from-[#cddaca] via-white to-[#cddaca] text-white">
      {/* Cover Photo */}
      <Card className="overflow-hidden rounded-3xl shadow-lg mb-6 bg-[#f7f0e9]">
        <div
          className="h-64 bg-gradient-to-r from-[#5a416f] to-[#00A8CC] relative "
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&h=400&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#5a416f]/80 to-[#00A8CC]/80 " />
        </div>

        {/* Profile Info */}
        <div className="px-8 pb-6 ">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-20 relative z-10">
            <Avatar className="h-40 w-40 border-4 border-[#5a416f] shadow-xl">
              <AvatarImage src="https://images.unsplash.com/photo-1762341116674-784c5dbedeb1?w=400&h=400&fit=crop" />
              <AvatarFallback>AJ</AvatarFallback>
            </Avatar>

            <div className="flex-1 ">
              <div className=" backdrop-blur-sm rounded-2xl p-4 md:mt-0 bg-[#f7f0e9]">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 bg-[#f7f0e9]">
                  <div>
                    <h1 className="mb-1 text-black">Alex Johnson</h1>
                    <p className="text-gray-600 mb-3">Event Manager @ ExpoTech</p>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>San Francisco, CA</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        <span>5+ years experience</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>342 connections</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f]/90">
                      <Edit className="mr-2 h-4 w-4 text-white" />
                      Edit Profile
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

      <div className="grid lg:grid-cols-3 gap-6 ">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6 ">
          {/* Stats */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-4 text-black bg-[#f7f0e9] ">Profile Analytics</h3>
            <div className="space-y-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white">
                  <div className="flex items-center gap-3 ">
                    <div className="h-10 w-10 rounded-xl bg-[#f7f0e9] flex items-center justify-center">
                      <stat.icon className="h-5 w-5 text-[#5a416f] bg-[#f7f0e9]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">{stat.label}</div>
                      <div className="text-black">{stat.value}</div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 rounded-full">
                    {stat.trend}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* About */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9] ">
            <h3 className="mb-3 text-black">About</h3>
            <p className="text-gray-600 mb-4">
              Passionate event manager with 5+ years of experience in organizing world-class exhibitions and trade shows. Specialized in tech events and digital transformation in the events industry.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <LinkIcon className="h-4 w-4 text-[#5a416f]" />
                <a href="#" className="text-[#5a416f] hover:underline">alexjohnson.com</a>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="h-4 w-4 text-[#5a416f]" />
                <a href="#" className="text-[#5a416f] hover:underline">alex@expotech.com</a>
              </div>
            </div>
          </Card>

          {/* Skills */}
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-black">Skills</h3>
              <Button variant="ghost" size="sm" className="text-[#5a416f] rounded-xl">
                <Edit className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <Badge key={i} variant="secondary" className="rounded-full bg-white text-[#63794c]">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="activity" className="w-full">
            <TabsList className="w-full rounded-2xl bg-white shadow-md p-1 bg-[#f7f0e9]">
              <TabsTrigger value="activity" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Activity
              </TabsTrigger>
              <TabsTrigger value="experience" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Experience
              </TabsTrigger>
              <TabsTrigger value="events" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
                Events
              </TabsTrigger>
            </TabsList>

            <TabsContent value="activity" className="mt-6 space-y-6">
              {userPosts.map((post, index) => (
                <PostCard key={index} {...post} />
              ))}
            </TabsContent>

            <TabsContent value="experience" className="mt-6 space-y-4">
              {experiences.map((exp, i) => (
                <Card key={i} className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                      <Briefcase className="h-6 w-6 text-[#5a416f]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-black ">{exp.title}</h4>
                      <p className="text-gray-600 mb-1">{exp.company}</p>
                      <p className="text-sm text-gray-500 mb-2">{exp.period}</p>
                      <p className="text-gray-700">{exp.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="events" className="mt-6">
              <div className="grid md:grid-cols-2 gap-6 ">
                {attendedEvents.map((event, index) => (
                  <EventCard key={index} {...event} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
