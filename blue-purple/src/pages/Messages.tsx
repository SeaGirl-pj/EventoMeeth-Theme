import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Search, Send, Paperclip, MoreVertical, Phone, Video, Star } from 'lucide-react';
import { ScrollArea } from '../components/ui/scroll-area';
import { Badge } from '../components/ui/badge';

export function Messages() {
  const [selectedChat, setSelectedChat] = useState(0);
  const [messageText, setMessageText] = useState('');

  const conversations = [
    {
      id: 0,
      name: 'Sarah Mitchell',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      lastMessage: 'Thanks for the event details! Looking forward to it.',
      timestamp: '2m ago',
      unread: 2,
      online: true,
    },
    {
      id: 1,
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      lastMessage: 'The booth design looks great! When can we meet?',
      timestamp: '1h ago',
      unread: 0,
      online: true,
    },
    {
      id: 2,
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      lastMessage: 'Perfect! See you at the expo.',
      timestamp: '3h ago',
      unread: 0,
      online: false,
    },
    {
      id: 3,
      name: 'David Park',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      lastMessage: 'Can you send me the pricing details?',
      timestamp: '1d ago',
      unread: 1,
      online: false,
    },
    {
      id: 4,
      name: 'Jennifer Williams',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop',
      lastMessage: 'Great working with you on this project!',
      timestamp: '2d ago',
      unread: 0,
      online: true,
    },
  ];

  const messages = [
    {
      id: 1,
      senderId: 0,
      text: 'Hi! I saw your post about the upcoming tech exhibition. Are there still spots available?',
      timestamp: '10:30 AM',
      isOwn: false,
    },
    {
      id: 2,
      senderId: 1,
      text: 'Yes! We still have booth spaces available. Would you like more information?',
      timestamp: '10:32 AM',
      isOwn: true,
    },
    {
      id: 3,
      senderId: 0,
      text: 'That would be great! I\'m particularly interested in corner booths if you have any.',
      timestamp: '10:35 AM',
      isOwn: false,
    },
    {
      id: 4,
      senderId: 1,
      text: 'Perfect timing! We have 2 corner booths left. Let me send you the details and pricing.',
      timestamp: '10:36 AM',
      isOwn: true,
    },
    {
      id: 5,
      senderId: 0,
      text: 'Thanks for the event details! Looking forward to it.',
      timestamp: '10:40 AM',
      isOwn: false,
    },
  ];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      setMessageText('');
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-[#cddaca] via-white to-[#cddaca] flex items-center justify-center">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Card className="rounded-3xl shadow-lg overflow-hidden" style={{ height: 'calc(100vh - 8rem)' }}>
          <div className="grid lg:grid-cols-12 h-full">
            {/* Conversations List */}
            <div className="lg:col-span-4 border-r border-gray-200 flex flex-col">
              {/* Search Header */}
              <div className="p-6 border-b border-gray-200">
                <h2 className="mb-4 text-black">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input placeholder="Search messages..." className="pl-10 rounded-xl" />
                </div>
              </div>

              {/* Conversations */}
              <ScrollArea className="flex-1">
                <div className="p-2">
                  {conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedChat(conv.id)}
                      className={`w-full p-4 rounded-2xl mb-2 transition-all ${
                        selectedChat === conv.id
                          ? 'bg-[#efe5fc] border border-[#4fc4cf]/20'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conv.avatar} />
                            <AvatarFallback>{conv.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          {conv.online && (
                            <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
                          )}
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm text-black truncate">{conv.name}</h4>
                            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{conv.timestamp}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                            {conv.unread > 0 && (
                              <Badge className="ml-2 bg-[#4fc4cf] text-white rounded-full h-5 min-w-5 flex items-center justify-center text-xs">
                                {conv.unread}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-8 flex flex-col">
              {/* Chat Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={conversations[selectedChat].avatar} />
                        <AvatarFallback>{conversations[selectedChat].name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {conversations[selectedChat].online && (
                        <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-black">{conversations[selectedChat].name}</h3>
                      <p className="text-sm text-gray-500">
                        {conversations[selectedChat].online ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <Phone className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <Video className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <Star className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex gap-3 max-w-[70%] ${message.isOwn ? 'flex-row-reverse' : ''}`}>
                        {!message.isOwn && (
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarImage src={conversations[selectedChat].avatar} />
                            <AvatarFallback>{conversations[selectedChat].name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                        <div>
                          <div
                            className={`p-4 rounded-2xl ${
                              message.isOwn
                                ? 'bg-[#4fc4cf] text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p>{message.text}</p>
                          </div>
                          <p className={`text-xs text-gray-500 mt-1 ${message.isOwn ? 'text-right' : ''}`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex gap-3 items-end">
                  <Button variant="ghost" size="icon" className="rounded-xl flex-shrink-0">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <div className="flex-1">
                    <Input
                      placeholder="Type a message..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="rounded-xl"
                    />
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    className="rounded-xl bg-[#4fc4cf] text-white hover:bg-[#4fc4cf]/90 flex-shrink-0"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
