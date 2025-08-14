import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  MessageSquare, 
  Download, 
  Share2,
  Users,
  Building,
  Calendar,
  DollarSign,
  Scale
} from "lucide-react";

interface RiskItem {
  level: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  clause: string;
  suggestion?: string;
}

interface ClauseAnalysis {
  id: string;
  title: string;
  original: string;
  simplified: string;
  risk: 'low' | 'medium' | 'high';
  category: string;
}

export const DocumentAnalysis = () => {
  const [selectedPersona, setSelectedPersona] = useState("general");

  // Sample analysis data
  const riskItems: RiskItem[] = [
    {
      level: 'high',
      title: 'Unlimited Liability Clause',
      description: 'You are responsible for ALL damages without any limit',
      clause: 'Clause 8.2',
      suggestion: 'Negotiate for a liability cap or limitation period'
    },
    {
      level: 'medium',
      title: 'Short Notice Period',
      description: 'Contract can be terminated with only 15 days notice',
      clause: 'Clause 12.1',
      suggestion: 'Request 30-60 days notice period for better planning'
    },
    {
      level: 'low',
      title: 'Standard Confidentiality',
      description: 'Normal confidentiality requirements apply',
      clause: 'Clause 15',
    }
  ];

  const clauses: ClauseAnalysis[] = [
    {
      id: '1',
      title: 'Payment Terms',
      original: 'The lessee shall remit payment within thirty (30) calendar days of receipt of invoice, whereupon failure to comply shall result in immediate termination and forfeiture of all deposits heretofore tendered.',
      simplified: 'You must pay within 30 days of getting the bill. If you\'re late, the landlord can end the lease immediately and keep your deposit.',
      risk: 'medium',
      category: 'Payment'
    },
    {
      id: '2',
      title: 'Indemnification',
      original: 'The lessee shall indemnify and hold harmless the lessor against all claims, damages, costs, and expenses arising from any breach of this agreement.',
      simplified: 'If you break the rules in this agreement, you must pay for any losses or legal costs the landlord faces because of it.',
      risk: 'high',
      category: 'Liability'
    },
    {
      id: '3',
      title: 'Force Majeure',
      original: 'Neither party shall be liable for any failure or delay in performance under this Agreement which is due to fire, flood, earthquake, or other acts of God.',
      simplified: 'If natural disasters or uncontrollable events prevent either party from fulfilling their obligations, they won\'t be held responsible.',
      risk: 'low',
      category: 'General'
    }
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-success bg-success/10 border-success/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'low': return <CheckCircle className="h-4 w-4" />;
      case 'medium': return <AlertTriangle className="h-4 w-4" />;
      case 'high': return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const personas = [
    { id: 'general', label: 'General User', icon: Users },
    { id: 'freelancer', label: 'Freelancer', icon: Users },
    { id: 'startup', label: 'Startup', icon: Building },
    { id: 'student', label: 'Student', icon: Users },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Document Analysis Complete
            </h2>
            <p className="text-lg text-muted-foreground">
              Your rental agreement has been analyzed and simplified
            </p>
          </div>

          {/* Document Overview */}
          <Card className="p-6 mb-8 bg-gradient-subtle border-border/50">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-primary/10 p-3 rounded-lg w-fit mx-auto mb-2">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">12</div>
                <div className="text-sm text-muted-foreground">Total Clauses</div>
              </div>
              
              <div className="text-center">
                <div className="bg-destructive/10 p-3 rounded-lg w-fit mx-auto mb-2">
                  <XCircle className="h-6 w-6 text-destructive" />
                </div>
                <div className="text-2xl font-bold text-foreground">2</div>
                <div className="text-sm text-muted-foreground">High Risk</div>
              </div>
              
              <div className="text-center">
                <div className="bg-warning/10 p-3 rounded-lg w-fit mx-auto mb-2">
                  <AlertTriangle className="h-6 w-6 text-warning" />
                </div>
                <div className="text-2xl font-bold text-foreground">3</div>
                <div className="text-sm text-muted-foreground">Medium Risk</div>
              </div>
              
              <div className="text-center">
                <div className="bg-success/10 p-3 rounded-lg w-fit mx-auto mb-2">
                  <CheckCircle className="h-6 w-6 text-success" />
                </div>
                <div className="text-2xl font-bold text-foreground">7</div>
                <div className="text-sm text-muted-foreground">Low Risk</div>
              </div>
            </div>
          </Card>

          {/* Persona Selector */}
          <Card className="p-6 mb-8">
            <h3 className="font-semibold text-lg mb-4 text-foreground">
              Choose Your Perspective
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {personas.map((persona) => (
                <Button
                  key={persona.id}
                  variant={selectedPersona === persona.id ? "default" : "outline"}
                  className="h-auto p-4 flex flex-col gap-2"
                  onClick={() => setSelectedPersona(persona.id)}
                >
                  <persona.icon className="h-5 w-5" />
                  <span className="text-sm">{persona.label}</span>
                </Button>
              ))}
            </div>
          </Card>

          <Tabs defaultValue="summary" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="clauses">Clauses</TabsTrigger>
              <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
              <TabsTrigger value="chat">Ask Questions</TabsTrigger>
            </TabsList>

            <TabsContent value="summary" className="space-y-6">
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-4 text-foreground">
                  Quick Summary for {personas.find(p => p.id === selectedPersona)?.label}
                </h3>
                
                {selectedPersona === 'freelancer' && (
                  <Alert className="mb-4">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>For Freelancers:</strong> This rental agreement has some clauses that could affect your business operations. Pay special attention to the liability and termination clauses.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="prose prose-sm max-w-none text-foreground">
                  <p className="text-muted-foreground mb-4">
                    This is a standard rental agreement with a few important points to consider:
                  </p>
                  
                  <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                    <li>Monthly rent of ₹25,000 due by the 5th of each month</li>
                    <li>Security deposit of ₹50,000 (2 months rent)</li>
                    <li>1-year lease term with option to renew</li>
                    <li>Tenant responsible for utilities and maintenance under ₹2,000</li>
                    <li>30-day notice required for termination</li>
                  </ul>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    Good for You
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Reasonable rent for the area</li>
                    <li>• Standard security deposit</li>
                    <li>• Pet-friendly policy</li>
                    <li>• Parking space included</li>
                  </ul>
                </Card>

                <Card className="p-6">
                  <h4 className="font-semibold mb-3 text-foreground flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    Be Careful About
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• High liability for damages</li>
                    <li>• Short termination notice</li>
                    <li>• Automatic rent increase clause</li>
                    <li>• Limited guest policy</li>
                  </ul>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="clauses" className="space-y-4">
              {clauses.map((clause) => (
                <Card key={clause.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-foreground">{clause.title}</h4>
                      <Badge variant="outline" className="mt-1">{clause.category}</Badge>
                    </div>
                    <Badge className={getRiskColor(clause.risk)}>
                      {getRiskIcon(clause.risk)}
                      <span className="ml-1 capitalize">{clause.risk} Risk</span>
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-sm text-muted-foreground mb-2">Original Text</h5>
                      <p className="text-sm text-foreground bg-muted/30 p-3 rounded border-l-4 border-border">
                        {clause.original}
                      </p>
                    </div>
                    
                    <div>
                      <h5 className="font-medium text-sm text-muted-foreground mb-2">Plain English</h5>
                      <p className="text-sm text-foreground bg-primary/5 p-3 rounded border-l-4 border-primary">
                        {clause.simplified}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="risks" className="space-y-4">
              {riskItems.map((risk, index) => (
                <Alert key={index} className={getRiskColor(risk.level)}>
                  <div className="flex items-start gap-3">
                    {getRiskIcon(risk.level)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{risk.title}</h4>
                        <Badge variant="outline" className="text-xs">{risk.clause}</Badge>
                      </div>
                      <p className="text-sm mb-2">{risk.description}</p>
                      {risk.suggestion && (
                        <p className="text-xs italic">💡 Suggestion: {risk.suggestion}</p>
                      )}
                    </div>
                  </div>
                </Alert>
              ))}
            </TabsContent>

            <TabsContent value="chat" className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-lg text-foreground">
                    Ask Questions About Your Document
                  </h3>
                </div>
                
                <div className="space-y-4 min-h-[300px] bg-muted/20 rounded-lg p-4">
                  <div className="text-center text-muted-foreground">
                    Chat interface will be implemented here.
                    Users can ask questions like:
                    <br />
                    "What happens if I terminate early?"
                    <br />
                    "Can I sublease this property?"
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <input 
                    type="text" 
                    placeholder="Ask a question about your document..."
                    className="flex-1 px-3 py-2 border border-border rounded-md bg-background text-foreground"
                  />
                  <Button>Send</Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Button variant="default" size="lg">
              <Download className="h-4 w-4 mr-2" />
              Download Summary
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="h-4 w-4 mr-2" />
              Share Analysis
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};