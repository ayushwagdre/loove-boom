import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Heart, MessageCircle, MapPin, Briefcase, GraduationCap, Calendar, Verified } from "lucide-react";
import type { User } from "@shared/schema";

export default function Profile() {
  const { id } = useParams<{ id: string }>();

  const { data: user, isLoading, error } = useQuery<User>({
    queryKey: ["/api/users", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-20 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="bg-gray-300 rounded-3xl h-96 mb-8"></div>
              <div className="bg-gray-300 rounded-lg h-8 w-1/3 mb-4"></div>
              <div className="bg-gray-300 rounded-lg h-4 w-2/3 mb-8"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-20 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Profile not found</h1>
            <p className="text-gray-600">The profile you're looking for doesn't exist.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Main Profile Card */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Profile Image */}
                  <div className="relative">
                    <img
                      src={user.profileImage || "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400"}
                      alt={user.fullName}
                      className="w-full h-96 lg:h-full object-cover"
                      data-testid="img-profile"
                    />
                    {user.isVerified && (
                      <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full">
                        <Verified className="h-5 w-5" />
                      </div>
                    )}
                    {user.isPremium && (
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Premium
                      </div>
                    )}
                  </div>

                  {/* Profile Info */}
                  <div className="p-8">
                    <div className="mb-6">
                      <h1 className="text-3xl font-playfair font-bold text-gray-800 mb-2" data-testid="text-name">
                        {user.fullName}
                      </h1>
                      <div className="flex items-center text-gray-600 mb-4">
                        <Calendar className="h-5 w-5 mr-2" />
                        <span data-testid="text-age">{user.age} years old</span>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      {user.location && (
                        <div className="flex items-center text-gray-700">
                          <MapPin className="h-5 w-5 mr-3 text-rose-500" />
                          <span data-testid="text-location">{user.location}</span>
                        </div>
                      )}
                      
                      {user.profession && (
                        <div className="flex items-center text-gray-700">
                          <Briefcase className="h-5 w-5 mr-3 text-warm-orange-500" />
                          <span data-testid="text-profession">{user.profession}</span>
                        </div>
                      )}
                      
                      {user.education && (
                        <div className="flex items-center text-gray-700">
                          <GraduationCap className="h-5 w-5 mr-3 text-purple-500" />
                          <span data-testid="text-education">{user.education}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-4">
                      <Button className="btn-gradient text-white flex-1" data-testid="button-like">
                        <Heart className="mr-2 h-5 w-5" />
                        Like Profile
                      </Button>
                      <Button variant="outline" className="flex-1" data-testid="button-message">
                        <MessageCircle className="mr-2 h-5 w-5" />
                        Send Message
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bio Section */}
            {user.bio && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-playfair font-bold text-gray-800 mb-4">About Me</h2>
                    <p className="text-gray-700 leading-relaxed" data-testid="text-bio">{user.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Interests Section */}
            {user.interests && user.interests.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-playfair font-bold text-gray-800 mb-4">Interests</h2>
                    <div className="flex flex-wrap gap-3">
                      {user.interests.map((interest, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="px-4 py-2 text-sm"
                          data-testid={`badge-interest-${index}`}
                        >
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Photo Gallery */}
            {user.images && user.images.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-playfair font-bold text-gray-800 mb-4">Photo Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {user.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${user.fullName} photo ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg"
                          data-testid={`img-gallery-${index}`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
