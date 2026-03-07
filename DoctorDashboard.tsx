import { Activity, AlertTriangle, CheckCircle2, Target } from "lucide-react";

const stats = [
  { label: "Total ECG Analyzed", value: "12,847", icon: Activity, color: "text-primary", bg: "bg-medical-blue-light" },
  { label: "Abnormal Detected", value: "1,293", icon: AlertTriangle, color: "text-medical-red", bg: "bg-medical-red-light" },
  { label: "Normal Cases", value: "11,554", icon: CheckCircle2, color: "text-medical-green", bg: "bg-medical-green-light" },
  { label: "System Accuracy", value: "97.3%", icon: Target, color: "text-medical-teal", bg: "bg-medical-teal-light" },
];

const weeklyData = [
  { day: "Mon", normal: 65, abnormal: 12 },
  { day: "Tue", normal: 72, abnormal: 8 },
  { day: "Wed", normal: 58, abnormal: 15 },
  { day: "Thu", normal: 80, abnormal: 10 },
  { day: "Fri", normal: 90, abnormal: 14 },
  { day: "Sat", normal: 45, abnormal: 6 },
  { day: "Sun", normal: 30, abnormal: 4 },
];

const maxVal = Math.max(...weeklyData.map((d) => d.normal + d.abnormal));

const DoctorDashboard = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl font-bold text-foreground mb-3">
          Doctor Dashboard
        </h2>
        <p className="text-muted-foreground">System overview and analytics</p>
      </div>

      <div className="max-w-5xl mx-auto space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="glass-card-elevated p-5 rounded-2xl animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`h-10 w-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="glass-card-elevated p-6 rounded-2xl">
          <h3 className="font-display font-bold text-foreground mb-4">Weekly Analysis Overview</h3>
          <div className="flex items-end gap-3 h-48">
            {weeklyData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex flex-col gap-0.5" style={{ height: `${((d.normal + d.abnormal) / maxVal) * 100}%` }}>
                  <div
                    className="w-full bg-medical-red/70 rounded-t-md transition-all duration-500"
                    style={{ height: `${(d.abnormal / (d.normal + d.abnormal)) * 100}%`, minHeight: 4 }}
                  />
                  <div
                    className="w-full bg-primary/70 rounded-b-md flex-1 transition-all duration-500"
                  />
                </div>
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-4 justify-center">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="h-2.5 w-2.5 rounded-sm bg-primary/70" /> Normal
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="h-2.5 w-2.5 rounded-sm bg-medical-red/70" /> Abnormal
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorDashboard;
