import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Upload, FileText, Trash2, AlertTriangle, CheckCircle, Mic } from "lucide-react";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadProgress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
}

export const DocumentUpload = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    Array.from(selectedFiles).forEach((file) => {
      const newFile: UploadedFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0,
        status: 'uploading'
      };

      setFiles(prev => [...prev, newFile]);

      // Simulate upload progress
      const interval = setInterval(() => {
        setFiles(prev => prev.map(f => {
          if (f.id === newFile.id) {
            const newProgress = f.uploadProgress + 10;
            if (newProgress >= 100) {
              clearInterval(interval);
              return { ...f, uploadProgress: 100, status: 'processing' };
            }
            return { ...f, uploadProgress: newProgress };
          }
          return f;
        }));
      }, 200);

      // Simulate processing completion
      setTimeout(() => {
        setFiles(prev => prev.map(f => 
          f.id === newFile.id 
            ? { ...f, status: 'completed' }
            : f
        ));
        
        toast({
          title: "Document Processed",
          description: `${file.name} has been analyzed successfully.`,
        });
      }, 3000);
    });
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status: UploadedFile['status']) => {
    switch (status) {
      case 'uploading':
      case 'processing':
        return <div className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
    }
  };

  const startVoiceRecording = () => {
    setIsListening(true);
    toast({
      title: "Voice Recording Started",
      description: "Speak your legal question or describe your document...",
    });
    
    // Simulate voice recording
    setTimeout(() => {
      setIsListening(false);
      toast({
        title: "Voice Recorded",
        description: "Processing your voice input...",
      });
    }, 3000);
  };

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Upload Your Legal Documents
            </h2>
            <p className="text-lg text-muted-foreground">
              Drag and drop your contracts, agreements, or legal documents for instant analysis
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Upload Area */}
            <Card 
              className={`p-8 border-2 border-dashed transition-all duration-300 cursor-pointer ${
                isDragging 
                  ? 'border-primary bg-primary/5 shadow-glow' 
                  : 'border-border hover:border-primary/50 hover:shadow-card'
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFileSelect(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="text-center space-y-4">
                <div className="bg-primary/10 p-4 rounded-full w-fit mx-auto">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg text-foreground">
                    Drop your documents here
                  </h3>
                  <p className="text-muted-foreground">
                    or click to browse files
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">PDF</Badge>
                  <Badge variant="outline">DOC</Badge>
                  <Badge variant="outline">DOCX</Badge>
                  <Badge variant="outline">TXT</Badge>
                </div>

                <Button variant="default" size="lg" className="mt-4">
                  <Upload className="h-4 w-4 mr-2" />
                  Choose Files
                </Button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files)}
              />
            </Card>

            {/* Voice Input Area */}
            <Card className="p-8 bg-gradient-secondary text-secondary-foreground">
              <div className="text-center space-y-4">
                <div className={`p-4 rounded-full w-fit mx-auto transition-all duration-300 ${
                  isListening 
                    ? 'bg-white/20 animate-pulse' 
                    : 'bg-white/10'
                }`}>
                  <Mic className="h-8 w-8" />
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg">
                    Voice Assistant
                  </h3>
                  <p className="text-secondary-foreground/80">
                    Ask questions about your documents or describe what you need help with
                  </p>
                </div>

                <Button 
                  variant={isListening ? "warning" : "secondary"}
                  size="lg" 
                  className="mt-4"
                  onClick={startVoiceRecording}
                  disabled={isListening}
                >
                  <Mic className="h-4 w-4 mr-2" />
                  {isListening ? 'Listening...' : 'Start Voice Input'}
                </Button>

                <div className="text-sm text-secondary-foreground/60">
                  Supported: Hindi, Telugu, Tamil, English
                </div>
              </div>
            </Card>
          </div>

          {/* Uploaded Files List */}
          {files.length > 0 && (
            <Card className="mt-8 p-6">
              <h3 className="font-semibold text-lg mb-4 text-foreground">
                Uploaded Documents ({files.length})
              </h3>
              
              <div className="space-y-4">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center gap-4 p-4 border border-border rounded-lg bg-muted/20">
                    <FileText className="h-8 w-8 text-primary shrink-0" />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-foreground truncate">
                          {file.name}
                        </p>
                        {getStatusIcon(file.status)}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{formatFileSize(file.size)}</span>
                        <Badge variant="outline" className="text-xs">
                          {file.status}
                        </Badge>
                      </div>
                      
                      {file.status !== 'completed' && (
                        <Progress value={file.uploadProgress} className="mt-2" />
                      )}
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFile(file.id)}
                      className="shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};