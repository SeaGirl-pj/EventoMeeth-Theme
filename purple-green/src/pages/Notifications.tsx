import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Heart, MessageCircle, UserPlus, Calendar, Briefcase, TrendingUp, CheckCheck } from 'lucide-react';

export function Notifications() {
  const notifications = [
    {
      id: 1,
      type: 'like',
      user: {
        name: 'Sarah Mitchell',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      },
      action: 'liked your post',
      content: '"Excited to announce our new partnership..."',
      timestamp: '2 minutes ago',
      read: false,
      icon: Heart,
    },
    {
      id: 2,
      type: 'comment',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      },
      action: 'commented on your post',
      content: '"Great insights! I completely agree with your approach."',
      timestamp: '1 hour ago',
      read: false,
      icon: MessageCircle,
    },
    {
      id: 3,
      type: 'connection',
      user: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      },
      action: 'accepted your connection request',
      timestamp: '3 hours ago',
      read: false,
      icon: UserPlus,
    },
    {
      id: 4,
      type: 'event',
      user: {
        name: 'Global Tech Exhibition',
        avatar: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200&h=200&fit=crop',
      },
      action: 'Event starts in 2 days',
      content: 'Don\'t forget to check your schedule',
      timestamp: '5 hours ago',
      read: true,
      icon: Calendar,
    },
    {
      id: 5,
      type: 'job',
      user: {
        name: 'ExpoWorld Inc',
        avatar: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=200&h=200&fit=crop',
      },
      action: 'posted a new opportunity',
      content: '"Senior Event Manager - Join our growing team"',
      timestamp: '1 day ago',
      read: true,
      icon: Briefcase,
    },
    {
      id: 6,
      type: 'mention',
      user: {
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      },
      action: 'mentioned you in a post',
      content: '"Thanks to @AlexJohnson for the amazing booth design"',
      timestamp: '1 day ago',
      read: true,
      icon: TrendingUp,
    },
  ];

  const getIconColor = (type: string) => {
    switch (type) {
      case 'like':
        return 'bg-red-100 text-red-600';
      case 'comment':
        return 'bg-blue-100 text-blue-600';
      case 'connection':
        return 'bg-green-100 text-green-600';
      case 'event':
        return 'bg-purple-100 text-purple-600';
      case 'job':
        return 'bg-orange-100 text-orange-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    
    <div className="container mx-auto px-4 py-6 max-w-4xl ">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="mb-1 text-black">Notifications</h1>
          <p className="text-gray-500">
            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'You\'re all caught up!'}
          </p>
        </div>
        <Button variant="outline" className="rounded-xl bg-[#5a416f] text-white">
          <CheckCheck className="mr-2 h-4 w-4" />
          Mark all as read
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full rounded-2xl bg-white shadow-md p-1 mb-6 bg-[#f7f0e9]">
          <TabsTrigger value="all" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
            All
          </TabsTrigger>
          <TabsTrigger value="unread" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
            Unread {unreadCount > 0 && `(${unreadCount})`}
          </TabsTrigger>
          <TabsTrigger value="connections" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
            Connections
          </TabsTrigger>
          <TabsTrigger value="events" className="flex-1 rounded-xl data-[state=active]:bg-[#5a416f] data-[state=active]:text-white">
            Events
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`p-5 rounded-2xl transition-all hover:shadow-md bg-[#f7f0e9] ${
                !notification.read ? 'bg-[#7ab38a]/10 border-[#5a416f]/20' : ''
              }`}
            >
              <div className="flex gap-4 ">
                <div className="relative ">
                  <Avatar className="h-12 w-12 ">
                    <AvatarImage src={notification.user.avatar} />
                    <AvatarFallback>{notification.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div
                    className={`absolute -bottom-1 -right-1 h-6 w-6 rounded-full flex items-center justify-center ${getIconColor(
                      notification.type
                    )}`}
                  >
                    <notification.icon className="h-3 w-3 " />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 ">
                      <p className="text-gray-900 mb-1">
                        <span className="text-black">{notification.user.name}</span>{' '}
                        <span className="text-gray-600">{notification.action}</span>
                      </p>
                      {notification.content && (
                        <p className="text-sm text-gray-600 mb-2">{notification.content}</p>
                      )}
                      <p className="text-sm text-gray-500">{notification.timestamp}</p>
                    </div>
                    {!notification.read && (
                      <div className="h-2 w-2 rounded-full bg-[#5a416f] flex-shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="unread" className="space-y-3 ">
          {notifications
            .filter((n) => !n.read)
            .map((notification) => (
              <Card
                key={notification.id}
                className="p-5 rounded-2xl bg-[#7ab38a]/10 transition-all hover:shadow-md"
              >
                <div className="flex gap-4 ">
                  <div className="relative">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={notification.user.avatar} />
                      <AvatarFallback>{notification.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-1 -right-1 h-6 w-6 rounded-full flex items-center justify-center ${getIconColor(
                        notification.type
                      )}`}
                    >
                      <notification.icon className="h-3 w-3" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className="text-gray-900 mb-1">
                          <span className="text-black">{notification.user.name}</span>{' '}
                          <span className="text-gray-600">{notification.action}</span>
                        </p>
                        {notification.content && (
                          <p className="text-sm text-gray-600 mb-2 ">{notification.content}</p>
                        )}
                        <p className="text-sm text-gray-500">{notification.timestamp}</p>
                      </div>
                      <div className="h-2 w-2 rounded-full bg-[#5a416f] flex-shrink-0 mt-2" />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="connections" className="space-y-3">
          {notifications
            .filter((n) => n.type === 'connection')
            .map((notification) => (
              <Card key={notification.id} className="p-5 rounded-2xl bg-[#f7f0e9] transition-all hover:shadow-md">
                <div className="flex gap-4 items-center">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={notification.user.avatar} />
                    <AvatarFallback>{notification.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-gray-900 mb-1">
                      <span className="text-black">{notification.user.name}</span>{' '}
                      <span className="text-gray-600">{notification.action}</span>
                    </p>
                    <p className="text-sm text-gray-500">{notification.timestamp}</p>
                  </div>
                  <Button variant="outline" className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f] hover:text-white">
                    View Profile
                  </Button>
                </div>
              </Card>
            ))}
        </TabsContent>

        <TabsContent value="events" className="space-y-3">
          {notifications
            .filter((n) => n.type === 'event')
            .map((notification) => (
              <Card key={notification.id} className="p-5 rounded-2xl bg-[#f7f0e9] transition-all hover:shadow-md ">
                <div className="flex gap-4 " >
                  <Avatar className="h-12 w-12 rounded-xl">
                    <AvatarImage src={notification.user.avatar} />
                    <AvatarFallback>{notification.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="text-black mb-1">{notification.user.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{notification.content}</p>
                    <p className="text-sm text-gray-500">{notification.timestamp}</p>
                  </div>
                  <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f]">
                    View Event
                  </Button>
                </div>
              </Card>
            ))}
        </TabsContent>
      </Tabs>
    </div>
    
  );
}
