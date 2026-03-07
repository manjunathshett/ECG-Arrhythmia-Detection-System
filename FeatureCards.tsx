import { LineChart, Brain, Zap, FileText } from "lucide-react";

const features = [
  {
    icon: LineChart,
    title: "ECG Signal Visualization",
    description: "Interactive waveform display with multi-lead support and real-time rendering.",
    color: "bg-medical-blue-light text-primary",
  },
  {
    icon: Brain,
    title: "Deep Learning Detection",
    description: "State-of-the-art neural networks trained on millions of ECG recordings.",
    color: "bg-medical-teal-light text-medical-teal",
  },
  {
    icon: Zap,
    title: "Real-Time AI Diagnosis",
    description: "Get instant arrhythmia classification results with confidence scores.",
    color: "bg-medical-amber-light text-medical-amber",
  },
  {
    icon: FileText,
    title: "Automated Medical Reports",
    description: "Generate structured patient reports ready for clinical review.",
    color: "bg-medical-green-light text-medical-green",
  },
];

const FeatureCards = () => {
  return (
    <section className="bg-secondary/30 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">
            System Capabilities
          </h2>
          <p className="text-muted-foreground">Powered by cutting-edge AI technology</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <div
              key={i}
              className="glass-card-elevated p-6 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`h-12 w-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
