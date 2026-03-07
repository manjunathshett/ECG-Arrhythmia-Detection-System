import { Button } from "@/components/ui/button";
import { Activity, ArrowRight } from "lucide-react";

const ECGWaveform = () => (
  <svg viewBox="0 0 600 200" className="w-full h-full" preserveAspectRatio="none">
    <defs>
      <linearGradient id="ecgGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="hsl(210 85% 45%)" stopOpacity="0" />
        <stop offset="30%" stopColor="hsl(210 85% 45%)" />
        <stop offset="70%" stopColor="hsl(170 65% 45%)" />
        <stop offset="100%" stopColor="hsl(170 65% 45%)" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M0,100 L50,100 L70,100 L80,60 L90,100 L100,100 L110,100 L115,20 L120,160 L125,80 L130,100 L150,100 L200,100 L220,100 L230,60 L240,100 L250,100 L260,100 L265,20 L270,160 L275,80 L280,100 L300,100 L350,100 L370,100 L380,60 L390,100 L400,100 L410,100 L415,20 L420,160 L425,80 L430,100 L450,100 L500,100 L520,100 L530,60 L540,100 L550,100 L560,100 L565,20 L570,160 L575,80 L580,100 L600,100"
      fill="none"
      stroke="url(#ecgGrad)"
      strokeWidth="2.5"
      strokeDasharray="1000"
      className="animate-ecg"
    />
    <path
      d="M0,100 L50,100 L70,100 L80,60 L90,100 L100,100 L110,100 L115,20 L120,160 L125,80 L130,100 L150,100 L200,100 L220,100 L230,60 L240,100 L250,100 L260,100 L265,20 L270,160 L275,80 L280,100 L300,100 L350,100 L370,100 L380,60 L390,100 L400,100 L410,100 L415,20 L420,160 L425,80 L430,100 L450,100 L500,100 L520,100 L530,60 L540,100 L550,100 L560,100 L565,20 L570,160 L575,80 L580,100 L600,100"
      fill="none"
      stroke="url(#ecgGrad)"
      strokeWidth="1"
      strokeDasharray="1000"
      className="animate-ecg opacity-30"
      style={{ animationDelay: "0.5s" }}
    />
  </svg>
);

const HeroSection = () => {
  return (
    <section className="relative gradient-hero overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              AI-Powered ECG{" "}
              <span className="text-gradient">Arrhythmia Detection</span>
            </h1>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="hero"
                size="lg"
                className="gap-2"
                onClick={() => document.getElementById('ecg-analysis')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start ECG Analysis <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="glass-card-elevated p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                </div>
              </div>
              <div className="h-40 relative">
                <ECGWaveform />
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
