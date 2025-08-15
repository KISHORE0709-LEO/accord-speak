import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Shield, Zap, Languages, FileText, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-30" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <Shield className="h-8 w-8 text-primary/20" />
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{animationDelay: '2s'}}>
        <FileText className="h-6 w-6 text-secondary/20" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float" style={{animationDelay: '4s'}}>
        <Languages className="h-7 w-7 text-accent/20" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding & Features */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-primary p-3 rounded-xl shadow-card">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Legal Connect</h1>
                <p className="text-muted-foreground">AI-Powered Legal Simplification</p>
              </div>
            </div>

            <div className="space-y-4">
              <Badge variant="secondary" className="mb-4 px-4 py-2">
                <Zap className="h-4 w-4 mr-2" />
                AI-Powered Legal Assistant
              </Badge>
              
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Transform Complex Legal Documents into
                <span className="bg-gradient-primary bg-clip-text text-transparent block">
                  Crystal Clear Language
                </span>
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Get instant risk analysis, multi-language support, and personalized guidance based on your profession.
              </p>
            </div>

            {/* Feature List */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                <Shield className="h-5 w-5 text-success" />
                <span className="text-sm font-medium">Risk Analysis</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                <Languages className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium">Multi-Language</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                <FileText className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Document Compare</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/50">
                <Zap className="h-5 w-5 text-warning" />
                <span className="text-sm font-medium">Voice Assistant</span>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <Card className="p-8 bg-card/80 backdrop-blur-sm border-border/50 shadow-elegant">
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Get Started
                </h3>
                <p className="text-muted-foreground">
                  Enter your email to access your legal document analyzer
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12"
                  />
                </div>

                <Button 
                  onClick={handleLogin}
                  disabled={!email || isLoading}
                  className="w-full h-12 text-lg"
                  size="lg"
                >
                  {isLoading ? (
                    <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                  ) : (
                    <ArrowRight className="h-5 w-5 mr-2" />
                  )}
                  {isLoading ? 'Setting up your workspace...' : 'Continue to Legal Connect'}
                </Button>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};