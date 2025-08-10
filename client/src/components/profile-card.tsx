import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Heart, MapPin, Briefcase } from "lucide-react";
import type { User } from "@shared/schema";

interface ProfileCardProps {
  user: User;
}

export default function ProfileCard({ user }: ProfileCardProps) {
  return (
    <motion.div 
      className="profile-card rounded-3xl p-6 shadow-lg"
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/profile/${user.id}`}>
        <div className="cursor-pointer">
          <img 
            src={user.profileImage || "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400"}
            alt={user.fullName}
            className="w-full h-64 object-cover rounded-2xl mb-4"
            data-testid={`img-profile-${user.id}`}
          />
          
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-1" data-testid={`text-name-${user.id}`}>
              {user.fullName}, {user.age}
            </h3>
            
            <div className="flex items-center justify-center text-gray-600 mb-2">
              <Briefcase className="h-4 w-4 mr-1" />
              <span className="text-sm" data-testid={`text-profession-${user.id}`}>
                {user.profession}
              </span>
            </div>
            
            {user.location && (
              <div className="flex items-center justify-center text-gray-600 mb-3">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm" data-testid={`text-location-${user.id}`}>
                  {user.location}
                </span>
              </div>
            )}
            
            {user.interests && user.interests.length > 0 && (
              <div className="flex justify-center space-x-2 mb-4 flex-wrap gap-2">
                {user.interests.slice(0, 2).map((interest, index) => (
                  <Badge 
                    key={index}
                    variant="secondary" 
                    className="text-xs px-2 py-1"
                    data-testid={`badge-interest-${user.id}-${index}`}
                  >
                    {interest}
                  </Badge>
                ))}
                {user.interests.length > 2 && (
                  <Badge variant="outline" className="text-xs px-2 py-1">
                    +{user.interests.length - 2}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
      
      <Button 
        className="btn-gradient text-white w-full transform hover:scale-105 transition-all duration-300"
        data-testid={`button-connect-${user.id}`}
      >
        <Heart className="mr-2 h-4 w-4" />
        Connect
      </Button>
    </motion.div>
  );
}
