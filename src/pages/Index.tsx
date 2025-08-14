import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { DocumentUpload } from "@/components/DocumentUpload";
import { DocumentAnalysis } from "@/components/DocumentAnalysis";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DocumentUpload />
        <DocumentAnalysis />
      </main>
    </div>
  );
};

export default Index;
