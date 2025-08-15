import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  MessageSquare, 
  Send, 
  Mic, 
  MicOff, 
  Bot, 
  User, 
  Volume2 
} from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface ChatInterfaceProps {
  selectedPersona: string;
  customProfession: string;
}

export const ChatInterface = ({ selectedPersona, customProfession }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: `Hello! I'm your AI legal assistant. I can help analyze your documents from a ${selectedPersona === 'custom' ? customProfession : selectedPersona} perspective. What would you like to know about your document?`,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateResponse(inputMessage, selectedPersona, customProfession),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateResponse = (question: string, persona: string, profession: string) => {
    const personaContext = persona === 'custom' ? profession : persona;
    
    if (question.toLowerCase().includes('terminate') || question.toLowerCase().includes('end')) {
      return `Based on your role as a ${personaContext}, early termination clauses could significantly impact you. For ${personaContext}s, I recommend paying special attention to notice periods and penalty fees. Would you like me to highlight specific termination risks in your document?`;
    }
    
    if (question.toLowerCase().includes('payment') || question.toLowerCase().includes('money')) {
      return `From a ${personaContext} perspective, payment terms are crucial. I can see payment deadlines, late fees, and penalty clauses that might affect your cash flow. As a ${personaContext}, you should be particularly aware of automatic payment increases and security deposit conditions.`;
    }
    
    if (question.toLowerCase().includes('risk') || question.toLowerCase().includes('danger')) {
      return `I've identified several risk factors relevant to ${personaContext}s. High-risk items include unlimited liability clauses and short notice periods. Medium-risk items include automatic rent increases. Would you like me to explain how these specifically impact someone in your position?`;
    }
    
    return `As a ${personaContext}, here's what you should know: I can analyze any clause in your document and explain how it specifically affects your situation. Try asking about specific terms like "What does the liability clause mean for me?" or "How does this contract protect my interests?"`;
  };

  const startVoiceRecording = () => {
    if (isListening) {
      setIsListening(false);
      toast({
        title: "Voice Recording Stopped",
        description: "Processing your voice input...",
      });
      
      // Simulate voice-to-text
      setTimeout(() => {
        setInputMessage("Can you explain the termination clause in simple terms?");
      }, 1000);
    } else {
      setIsListening(true);
      toast({
        title: "Voice Recording Started",
        description: "Speak your question about the document...",
      });
    }
  };

  const speakResponse = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
      
      toast({
        title: "Reading Response",
        description: "Playing audio response...",
      });
    } else {
      toast({
        title: "Text-to-Speech Not Available",
        description: "Your browser doesn't support text-to-speech.",
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="p-6 h-[500px] flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-lg text-foreground">
          Ask Questions About Your Document
        </h3>
        <Badge variant="secondary" className="ml-auto">
          {selectedPersona === 'custom' ? customProfession : selectedPersona} Mode
        </Badge>
      </div>
      
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2 bg-muted/20 rounded-lg">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.type === 'bot' && (
              <div className="bg-primary/10 p-2 rounded-full shrink-0">
                <Bot className="h-4 w-4 text-primary" />
              </div>
            )}
            
            <div className={`max-w-[80%] ${message.type === 'user' ? 'order-first' : ''}`}>
              <div
                className={`p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground ml-auto'
                    : 'bg-card border border-border'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
              
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  {message.timestamp.toLocaleTimeString()}
                </span>
                {message.type === 'bot' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => speakResponse(message.content)}
                    className="h-6 w-6 p-0"
                  >
                    <Volume2 className="h-3 w-3" />
                  </Button>
                )}
              </div>
            </div>
            
            {message.type === 'user' && (
              <div className="bg-muted p-2 rounded-full shrink-0">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3 justify-start">
            <div className="bg-primary/10 p-2 rounded-full shrink-0">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div className="bg-card border border-border p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Input
            placeholder="Ask a question about your document..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="pr-12"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={startVoiceRecording}
            className={`absolute right-1 top-1 h-8 w-8 p-0 ${isListening ? 'text-destructive' : 'text-muted-foreground'}`}
          >
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </Button>
        </div>
        <Button onClick={handleSendMessage} disabled={!inputMessage.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="text-xs text-muted-foreground mt-2 text-center">
        Voice input supports Hindi, Telugu, Tamil, and English
      </div>
    </Card>
  );
};