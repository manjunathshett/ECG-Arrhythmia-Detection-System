import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="gradient-primary p-1.5 rounded-lg">
                <Heart className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-foreground">MedAI ECG Analyzer</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered ECG analysis platform for accurate arrhythmia detection and automated medical reporting.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-foreground mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-foreground transition-colors cursor-pointer">Documentation</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">API Reference</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Research Papers</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Model Architecture</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-foreground mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@medai-ecg.com</li>
              <li>+1 (555) 123-4567</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-foreground mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-foreground transition-colors cursor-pointer">HIPAA Compliance</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          © 2026 MedAI ECG Analyzer. All rights reserved. For clinical research use only.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
