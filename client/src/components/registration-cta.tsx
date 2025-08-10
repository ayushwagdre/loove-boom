import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function RegistrationCta() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
  });

  const quickRegisterMutation = useMutation({
    mutationFn: async (userData: any) => {
      return apiRequest("POST", "/api/users", {
        ...userData,
        password: "temp123", // Temporary password for quick registration
      });
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: "Welcome to HeartConnect! Please complete your profile.",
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
    
    if (!formData.fullName || !formData.email || !formData.gender) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    quickRegisterMutation.mutate(formData);
  };

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section className="py-20 gradient-bg relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-12 shadow-2xl"
        >
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-white mb-6">
            Ready to Find Your <span className="text-yellow-300">Soulmate?</span>
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join over 1 million users who have found love through our platform. Your perfect match is just a click away.
          </p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 max-w-md mx-auto"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input 
                  type="text" 
                  placeholder="Full Name" 
                  value={formData.fullName}
                  onChange={(e) => updateFormData('fullName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 transition-colors duration-300"
                  data-testid="input-quick-name"
                />
              </div>
              <div>
                <Input 
                  type="email" 
                  placeholder="Email Address" 
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 transition-colors duration-300"
                  data-testid="input-quick-email"
                />
              </div>
              <div>
                <Input 
                  type="tel" 
                  placeholder="Phone Number" 
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 transition-colors duration-300"
                  data-testid="input-quick-phone"
                />
              </div>
              <div>
                <Select value={formData.gender} onValueChange={(value) => updateFormData('gender', value)}>
                  <SelectTrigger className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-rose-500 transition-colors duration-300" data-testid="select-quick-gender">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                type="submit" 
                className="btn-gradient text-white px-8 py-3 rounded-xl w-full text-lg font-semibold transform hover:scale-105 transition-all duration-300"
                disabled={quickRegisterMutation.isPending}
                data-testid="button-quick-register"
              >
                {quickRegisterMutation.isPending ? (
                  "Creating Account..."
                ) : (
                  <>
                    Create Free Account
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
            
            <p className="text-gray-600 text-sm mt-4">
              By signing up, you agree to our{" "}
              <a href="#" className="text-rose-500 hover:underline">Terms & Conditions</a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
