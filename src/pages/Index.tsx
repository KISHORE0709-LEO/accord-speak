import { useState } from "react";
import { Header } from "@/components/Header";
import { LoginPage } from "@/components/LoginPage";
import { PersonaSelector } from "@/components/PersonaSelector";
import { DocumentUpload } from "@/components/DocumentUpload";
import { DocumentAnalysis } from "@/components/DocumentAnalysis";

const Index = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState("general");
  const [customProfession, setCustomProfession] = useState("");

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PersonaSelector 
        selectedPersona={selectedPersona}
        onPersonaChange={setSelectedPersona}
        customProfession={customProfession}
        onCustomProfessionChange={setCustomProfession}
      />
      <main>
        <DocumentUpload />
        <DocumentAnalysis 
          selectedPersona={selectedPersona}
          customProfession={customProfession}
        />
      </main>
    </div>
  );
};

export default Index;
