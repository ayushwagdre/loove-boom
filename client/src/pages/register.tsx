import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Heart, UserPlus } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { InsertUser } from "@shared/schema";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<Partial<InsertUser>>({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    gender: "",
    age: undefined,
    location: "",
    profession: "",
    education: "",
    bio: "",
    interests: [],
  });

  const [interests, setInterests] = useState<string>("");

  const registerMutation = useMutation({
    mutationFn: async (userData: InsertUser) => {
      return apiRequest("POST", "/api/users", userData);
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Welcome to HeartConnect. Your journey to find love begins now!",
      });
      setLocation("/browse");
    },
    onError: () => {
      toast({
        title: "Registration Failed",
        description: "Please check your information and try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.password || !formData.gender) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const interestsArray = interests.split(",").map(i => i.trim()).filter(Boolean);
    
    registerMutation.mutate({
      ...formData,
      interests: interestsArray,
    } as InsertUser);
  };

  const updateFormData = (key: keyof InsertUser, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl lg:text-5xl font-playfair font-bold text-gray-800 mb-4">
              Join <span className="text-gradient">HeartConnect</span>
            </h1>
            <p className="text-xl text-gray-600">
              Start your journey to find your perfect match
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-center justify-center">
                  <UserPlus className="mr-2 h-6 w-6" />
                  Create Your Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Basic Information</h3>
                    
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => updateFormData('fullName', e.target.value)}
                        required
                        data-testid="input-full-name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateFormData('email', e.target.value)}
                          required
                          data-testid="input-email"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateFormData('phone', e.target.value)}
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="password">Password *</Label>
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => updateFormData('password', e.target.value)}
                        required
                        data-testid="input-password"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label>Gender *</Label>
                        <Select value={formData.gender} onValueChange={(value) => updateFormData('gender', value)}>
                          <SelectTrigger data-testid="select-gender">
                            <SelectValue placeholder="Select Gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="age">Age</Label>
                        <Input
                          id="age"
                          type="number"
                          min="18"
                          max="100"
                          value={formData.age || ""}
                          onChange={(e) => updateFormData('age', parseInt(e.target.value) || undefined)}
                          data-testid="input-age"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Professional Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Professional Information</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={formData.location}
                          onChange={(e) => updateFormData('location', e.target.value)}
                          data-testid="input-location"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="profession">Profession</Label>
                        <Input
                          id="profession"
                          value={formData.profession}
                          onChange={(e) => updateFormData('profession', e.target.value)}
                          data-testid="input-profession"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="education">Education</Label>
                      <Input
                        id="education"
                        value={formData.education}
                        onChange={(e) => updateFormData('education', e.target.value)}
                        data-testid="input-education"
                      />
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
                    
                    <div>
                      <Label htmlFor="bio">About Me</Label>
                      <Textarea
                        id="bio"
                        rows={4}
                        value={formData.bio}
                        onChange={(e) => updateFormData('bio', e.target.value)}
                        placeholder="Tell us about yourself, your interests, and what you're looking for..."
                        data-testid="textarea-bio"
                      />
                    </div>

                    <div>
                      <Label htmlFor="interests">Interests (comma separated)</Label>
                      <Input
                        id="interests"
                        value={interests}
                        onChange={(e) => setInterests(e.target.value)}
                        placeholder="e.g., Travel, Reading, Music, Sports"
                        data-testid="input-interests"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="btn-gradient text-white w-full py-3 text-lg font-semibold"
                    disabled={registerMutation.isPending}
                    data-testid="button-register"
                  >
                    {registerMutation.isPending ? (
                      "Creating Account..."
                    ) : (
                      <>
                        <Heart className="mr-2 h-5 w-5" />
                        Create My Profile
                      </>
                    )}
                  </Button>

                  <p className="text-center text-gray-600 text-sm">
                    By creating an account, you agree to our{" "}
                    <a href="#" className="text-rose-500 hover:underline">Terms & Conditions</a>{" "}
                    and{" "}
                    <a href="#" className="text-rose-500 hover:underline">Privacy Policy</a>
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
