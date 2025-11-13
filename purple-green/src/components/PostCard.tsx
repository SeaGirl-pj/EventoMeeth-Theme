import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface PostCardProps {
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  tags?: string[];
}

export function PostCard({ author, content, image, likes, comments, shares, timestamp, tags }: PostCardProps) {
  return (
    <Card className="p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow bg-[#f7f0e9]">
      {/* Post Header */}
      <div className="flex items-start justify-between mb-4 ">
        <div className="flex gap-3">
          <Avatar className="h-12 w-12 border-2 border-gray-100">
            <AvatarImage src={author.avatar} />
            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h4 className="text-black">{author.name}</h4>
            <p className="text-gray-500 text-sm">{author.title}</p>
            <p className="text-gray-400 text-xs">{timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal className="h-5 w-5 text-gray-500" />
        </Button>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 mb-3">{content}</p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="rounded-full bg-white text-[#63794c] hover:bg-gray-100">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Post Image */}
      {image && (
        <div className="mb-4 rounded-xl overflow-hidden">
          <img src={image} alt="Post content" className="w-full h-64 object-cover" />
        </div>
      )}

      {/* Engagement Stats */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100 text-sm text-gray-500">
        <div>{likes} likes</div>
        <div className="flex gap-3">
          <span>{comments} comments</span>
          <span>{shares} shares</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" className="flex-1 rounded-xl hover:bg-gray-100">
          <Heart className="mr-2 h-5 w-5" />
          Like
        </Button>
        <Button variant="ghost" className="flex-1 rounded-xl hover:bg-gray-100">
          <MessageCircle className="mr-2 h-5 w-5" />
          Comment
        </Button>
        <Button variant="ghost" className="flex-1 rounded-xl hover:bg-gray-100">
          <Share2 className="mr-2 h-5 w-5" />
          Share
        </Button>
        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-gray-100">
          <Bookmark className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
}
