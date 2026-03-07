import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Zap, X } from "lucide-react";



const ECGUploadPanel = ({ onAnalyze }: { onAnalyze: (data: any) => void }) => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setErrorMsg(null);
    }
  };

  const handleClearFile = () => {
    setFile(null);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setAnalyzing(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze ECG");
      }

      onAnalyze(data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An error occurred");
    } finally {
      setAnalyzing(false);
    }
  };


  return (
    <section className="container mx-auto px-4 py-16" id="ecg-analysis">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-foreground mb-3">
          ECG Upload & Analysis
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Upload an ECG signal file and let our AI analyze it in seconds.
        </p>
      </div>

      <div className="max-w-3xl mx-auto glass-card-elevated p-8 rounded-2xl">
        <div className="flex flex-col items-center gap-6">
          {!file ? (
            <>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".csv,.edf,.mat"
              />
              <button
                onClick={handleUploadClick}
                className="w-full border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-10 text-center transition-all duration-300 hover:bg-secondary/50 group"
              >
                <Upload className="h-10 w-10 mx-auto text-muted-foreground group-hover:text-primary transition-colors mb-3" />
                <p className="font-medium text-foreground">Drop ECG file here or click to upload</p>
                <p className="text-sm text-muted-foreground mt-1">Supports .csv, .edf, .mat formats</p>
              </button>
            </>
          ) : (
            <div className="w-full space-y-4 animate-fade-in">
              <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
                <FileText className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-foreground flex-1">{file.name}</span>
                <span className="text-xs text-medical-green font-medium px-2 py-1 bg-medical-green-light rounded-full">Uploaded</span>
                <button
                  onClick={handleClearFile}
                  className="p-1 hover:bg-destructive/10 text-muted-foreground hover:text-destructive rounded-full transition-colors ml-2"
                  title="Remove file"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {errorMsg && (
                <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                  {errorMsg}
                </div>
              )}
            </div>
          )}

          <Button
            variant="hero"
            size="lg"
            className="gap-2 w-full sm:w-auto"
            disabled={!file || analyzing}
            onClick={handleAnalyze}
          >
            {analyzing ? (
              <>
                <div className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" /> Analyze ECG
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ECGUploadPanel;
