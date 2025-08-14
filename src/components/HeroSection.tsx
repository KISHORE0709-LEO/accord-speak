import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Mic, Languages, Shield, Zap, FileText } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-20" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <Shield className="h-8 w-8 text-primary/30" />
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{animationDelay: '2s'}}>
        <FileText className="h-6 w-6 text-secondary/30" />
      </div>
      <div className="absolute bottom-40 left-20 animate-float" style={{animationDelay: '4s'}}>
        <Languages className="h-7 w-7 text-accent/30" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Main Headline */}
          <div className="space-y-4">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Zap className="h-4 w-4 mr-2" />
              AI-Powered Legal Assistant
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Make Legal Documents
              <span className="bg-gradient-primary bg-clip-text text-transparent block">
                Crystal Clear
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform complex legal jargon into simple, understandable language. 
              Get instant risk analysis, multi-language support, and personalized guidance.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" variant="premium" className="text-lg px-8 py-4">
              <Upload className="h-5 w-5 mr-2" />
              Upload Document
            </Button>
            
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 bg-background/80 backdrop-blur-sm">
              <Mic className="h-5 w-5 mr-2" />
              Try Voice Assistant
            </Button>
          </div>

          {/* Feature Highlights */}
          <div className="grid md:grid-cols-3 gap-6 pt-16">
            <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:shadow-elegant transition-all duration-300">
              <div className="bg-success/10 p-3 rounded-lg w-fit mx-auto mb-4">
                <Shield className="h-6 w-6 text-success" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Risk Analysis</h3>
              <p className="text-muted-foreground">
                Get instant color-coded risk assessment with clear explanations
              </p>
            </Card>

            <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:shadow-elegant transition-all duration-300">
              <div className="bg-accent/10 p-3 rounded-lg w-fit mx-auto mb-4">
                <Languages className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Multi-Language</h3>
              <p className="text-muted-foreground">
                Available in Hindi, Telugu, Tamil, and English with voice support
              </p>
            </Card>

            <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:shadow-elegant transition-all duration-300">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mx-auto mb-4">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Document Comparison</h3>
              <p className="text-muted-foreground">
                Compare contract versions and track changes instantly
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};