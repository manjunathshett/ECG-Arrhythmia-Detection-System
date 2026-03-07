import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, FileText, User, Stethoscope } from "lucide-react";
import { AnalysisResult } from "@/pages/Index";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const PatientReport = ({ result }: { result: AnalysisResult }) => {
  const isNormal = result.prediction === "Normal Beat";
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const reportData = [
    { label: "Analyzed Beats", value: result.beats_analyzed.toString() },
    { label: "ECG Analysis Result", value: isNormal ? "Normal Rhythm Detected" : "Irregular Rhythm Detected" },
    { label: "Detected Condition", value: result.prediction },
    { label: "Confidence Score", value: `${result.confidence}%` },
    { label: "Recommended Action", value: isNormal ? "Routine follow-up." : "Refer to cardiologist for further evaluation." },
  ];

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;

    try {
      setIsDownloading(true);

      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        backgroundColor: "#ffffff", // Professional white background
        onclone: (clonedDoc) => {
          const el = clonedDoc.querySelector("[data-pdf-container]") as HTMLElement;
          if (el) {
            el.style.backgroundColor = "#ffffff";
            el.style.color = "#0f172a"; // Dark slate for main text
            el.style.boxShadow = "none";

            // Force text colors for all text elements to ensure readability
            const labels = el.querySelectorAll('.text-muted-foreground');
            labels.forEach((label) => {
              (label as HTMLElement).style.color = "#64748b"; // Slate-500
            });
            const values = el.querySelectorAll('.text-foreground');
            values.forEach((val) => {
              (val as HTMLElement).style.color = "#0f172a"; // Slate-900
            });
            const borders = el.querySelectorAll('.border-border');
            borders.forEach((border) => {
              (border as HTMLElement).style.borderColor = "#e2e8f0"; // Slate-200
            });
            const icons = el.querySelectorAll('.bg-secondary');
            icons.forEach((icon) => {
              (icon as HTMLElement).style.backgroundColor = "#f1f5f9"; // Slate-100
            });
            const gradientHeader = el.querySelectorAll('.gradient-primary');
            gradientHeader.forEach((header) => {
              // Keep the brand color header but ensure it doesn't look dark
              (header as HTMLElement).style.background = "linear-gradient(90deg, #14b8a6 0%, #06b6d4 100%)";
            });
          }
        }
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`ECG_Report_${new Date().getTime()}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-foreground mb-3">
          Automated Patient Report
        </h2>
        <p className="text-muted-foreground">AI-generated structured medical report</p>
      </div>

      <div ref={reportRef} data-pdf-container="true" className="max-w-2xl mx-auto glass-card-elevated rounded-2xl overflow-hidden animate-fade-in bg-[#1C1C1E] text-white">
        <div className="gradient-primary p-5 flex items-center gap-3">
          <FileText className="h-6 w-6 text-primary-foreground" />
          <div>
            <p className="font-display font-bold text-primary-foreground">ECG Analysis Report</p>
            <p className="text-sm text-primary-foreground/80">Generated: March 6, 2026</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
              <User className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Analyzed by</p>
              <p className="font-medium text-foreground">MedAI ECG Analyzer v3.2</p>
            </div>
            <Stethoscope className="h-5 w-5 text-muted-foreground ml-auto" />
          </div>

          {reportData.map((item, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 py-2">
              <span className="text-sm font-medium text-muted-foreground min-w-[160px]">{item.label}</span>
              <span className="text-sm text-foreground font-medium">{item.value}</span>
            </div>
          ))}

          <div className="pt-4 border-t border-border data-html2canvas-ignore">
            <Button
              variant="hero"
              className="w-full gap-2"
              onClick={handleDownloadPDF}
              disabled={isDownloading}
            >
              <Download className="h-4 w-4" />
              {isDownloading ? "Generating PDF..." : "Download Report (PDF)"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PatientReport;
