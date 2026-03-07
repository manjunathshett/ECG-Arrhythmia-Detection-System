import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ECGUploadPanel from "@/components/ECGUploadPanel";
import DiagnosisResults from "@/components/DiagnosisResults";
import PatientReport from "@/components/PatientReport";
import FeatureCards from "@/components/FeatureCards";
import ChatbotWidget from "@/components/ChatbotWidget";

export interface AnalysisResult {
  prediction: string;
  confidence: number;
  model_accuracy: number;
  beats_analyzed: number;
}

const Index = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <ECGUploadPanel onAnalyze={(data) => setResult(data)} />
      {result && (
        <div className="animate-fade-in">
          <DiagnosisResults result={result} />
          <PatientReport result={result} />
        </div>
      )}
      <FeatureCards />
      <ChatbotWidget />
    </div>
  );
};

export default Index;
