import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Upload } from "lucide-react";

const navItems = ["Dashboard", "ECG Analysis", "Patient Reports", "About", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-card-elevated border-b border-border/40">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <div></div>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="hero" size="sm" className="hidden sm:flex gap-2">
            <Upload className="h-4 w-4" /> Upload ECG
          </Button>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/40 bg-card p-4 space-y-1 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item}
              className="block w-full text-left px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary"
            >
              {item}
            </button>
          ))}
          <Button variant="hero" size="sm" className="w-full mt-2 gap-2">
            <Upload className="h-4 w-4" /> Upload ECG
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
