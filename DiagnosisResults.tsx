import { Heart, Activity, AlertTriangle, Shield, CheckCircle2 } from "lucide-react";
import { AnalysisResult } from "@/pages/Index";

const DiagnosisResults = ({ result }: { result: AnalysisResult }) => {
  const isNormal = result.prediction === "Normal Beat";
  const statusIcon = isNormal ? <CheckCircle2 className="h-5 w-5 text-medical-green" /> : <AlertTriangle className="h-5 w-5 text-medical-amber" />;
  const statusColor = isNormal ? "text-medical-green" : "text-medical-red";
  const bgColor = isNormal ? "bg-medical-green-light" : "bg-medical-red-light";
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-foreground mb-3">
          AI Diagnosis Results
        </h2>
        <p className="text-muted-foreground">Deep learning analysis complete</p>
      </div>

      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-4">
        <div className="glass-card-elevated p-6 rounded-2xl animate-fade-in" style={{ animationDelay: "0s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`h-10 w-10 rounded-xl ${bgColor} flex items-center justify-center`}>
              <Heart className={`h-5 w-5 ${statusColor}`} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Detected Condition</p>
              <p className="font-display font-bold text-foreground">{result.prediction}</p>
            </div>
          </div>
        </div>

        <div className="glass-card-elevated p-6 rounded-2xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-medical-blue-light flex items-center justify-center">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Confidence Score</p>
              <p className="font-display font-bold text-foreground">{result.confidence}%</p>
            </div>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div className="gradient-primary h-2 rounded-full transition-all duration-1000" style={{ width: `${result.confidence}%` }} />
          </div>
        </div>

        <div className="glass-card-elevated p-6 rounded-2xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`h-10 w-10 rounded-xl ${isNormal ? 'bg-medical-green-light' : 'bg-medical-amber-light'} flex items-center justify-center`}>
              {statusIcon}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Heart Rhythm Status</p>
              <p className={`font-display font-bold ${statusColor}`}>{isNormal ? "Normal" : "Abnormal"}</p>
            </div>
          </div>
        </div>

        <div className="glass-card-elevated p-6 rounded-2xl animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`h-10 w-10 rounded-xl ${isNormal ? 'bg-medical-green-light' : 'bg-medical-amber-light'} flex items-center justify-center`}>
              <Shield className={`h-5 w-5 ${isNormal ? 'text-medical-green' : 'text-medical-amber'}`} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Risk Level</p>
              <div className="flex items-center gap-2">
                <p className={`font-display font-bold ${isNormal ? 'text-medical-green' : 'text-medical-amber'}`}>{isNormal ? "Low" : "Medium-High"}</p>
                <div className="flex gap-1">
                  <div className={`h-2 w-6 rounded-full ${isNormal ? 'bg-medical-green' : 'bg-medical-amber/30'}`} />
                  <div className={`h-2 w-6 rounded-full ${isNormal ? 'bg-secondary' : 'bg-medical-amber'}`} />
                  <div className={`h-2 w-6 rounded-full ${isNormal ? 'bg-secondary' : 'bg-medical-amber/30'}`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosisResults;
