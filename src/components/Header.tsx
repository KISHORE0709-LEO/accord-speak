import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe, Mic, FileText, Shield } from "lucide-react";

export const Header = () => {
  const [language, setLanguage] = useState("en");

  return (
    <header className="bg-gradient-subtle border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-primary p-2 rounded-lg shadow-card">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Legal Connect</h1>
            <p className="text-xs text-muted-foreground">AI-Powered Legal Simplification</p>
          </div>
        </div>

        {/* Navigation & Tools */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-32 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिंदी</SelectItem>
                <SelectItem value="te">తెలుగు</SelectItem>
                <SelectItem value="ta">தமிழ்</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Voice Assistant Indicator */}
          <Badge variant="secondary" className="gap-1">
            <Mic className="h-3 w-3" />
            Voice Ready
          </Badge>

          {/* Document Count */}
          <Badge variant="outline" className="gap-1">
            <FileText className="h-3 w-3" />
            0 Documents
          </Badge>
        </div>
      </div>
    </header>
  );
};