import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Users, 
  Building, 
  Briefcase, 
  Home, 
  Stethoscope, 
  GraduationCap,
  Plus,
  Check
} from "lucide-react";

interface Persona {
  id: string;
  label: string;
  icon: any;
  description: string;
}

interface PersonaSelectorProps {
  selectedPersona: string;
  onPersonaChange: (persona: string) => void;
  customProfession: string;
  onCustomProfessionChange: (profession: string) => void;
}

export const PersonaSelector = ({ 
  selectedPersona, 
  onPersonaChange, 
  customProfession, 
  onCustomProfessionChange 
}: PersonaSelectorProps) => {
  const [showCustomInput, setShowCustomInput] = useState(false);

  const personas: Persona[] = [
    { 
      id: 'general', 
      label: 'General User', 
      icon: Users,
      description: 'Standard analysis for everyday users'
    },
    { 
      id: 'freelancer', 
      label: 'Freelancer', 
      icon: Briefcase,
      description: 'Focus on work contracts and client agreements'
    },
    { 
      id: 'startup', 
      label: 'Startup', 
      icon: Building,
      description: 'Business contracts and investment terms'
    },
    { 
      id: 'student', 
      label: 'Student', 
      icon: GraduationCap,
      description: 'Educational and housing agreements'
    },
    { 
      id: 'homeowner', 
      label: 'Homeowner', 
      icon: Home,
      description: 'Property and rental agreements'
    },
    { 
      id: 'healthcare', 
      label: 'Healthcare', 
      icon: Stethoscope,
      description: 'Medical and insurance documents'
    },
  ];

  const handleCustomSubmit = () => {
    if (customProfession.trim()) {
      onPersonaChange('custom');
      setShowCustomInput(false);
    }
  };

  return (
    <div className="bg-gradient-subtle border-b border-border/50 sticky top-[73px] z-40 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg text-foreground">
              Choose Your Perspective
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCustomInput(!showCustomInput)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Custom Profession
            </Button>
          </div>

          {/* Custom Profession Input */}
          {showCustomInput && (
            <div className="mb-6 p-4 bg-card/50 rounded-lg border border-border/50">
              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <Label htmlFor="custom-profession" className="text-sm font-medium mb-2 block">
                    Enter your profession
                  </Label>
                  <Input
                    id="custom-profession"
                    placeholder="e.g., Public Servant, Teacher, Engineer..."
                    value={customProfession}
                    onChange={(e) => onCustomProfessionChange(e.target.value)}
                    className="h-9"
                  />
                </div>
                <Button 
                  onClick={handleCustomSubmit}
                  disabled={!customProfession.trim()}
                  size="sm"
                  className="h-9"
                >
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Persona Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {personas.map((persona) => (
              <Button
                key={persona.id}
                variant={selectedPersona === persona.id ? "default" : "outline"}
                className="h-auto p-3 flex flex-col gap-2 text-center relative group"
                onClick={() => onPersonaChange(persona.id)}
              >
                <persona.icon className="h-5 w-5 mx-auto" />
                <div>
                  <div className="font-medium text-xs">{persona.label}</div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-50">
                    <div className="bg-popover text-popover-foreground text-xs px-2 py-1 rounded border shadow-lg whitespace-nowrap">
                      {persona.description}
                    </div>
                  </div>
                </div>
              </Button>
            ))}
            
            {/* Custom Profession Button */}
            {selectedPersona === 'custom' && customProfession && (
              <Button
                variant="default"
                className="h-auto p-3 flex flex-col gap-2 text-center"
                onClick={() => onPersonaChange('custom')}
              >
                <Briefcase className="h-5 w-5 mx-auto" />
                <div className="font-medium text-xs">{customProfession}</div>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};