import { Shield, Lock, AlertTriangle, Code, LayoutDashboard, FileText, Settings } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Shield, label: "Password Analyzer", path: "/password" },
  { icon: Lock, label: "Encryption", path: "/encryption" },
  { icon: AlertTriangle, label: "Phishing Detector", path: "/phishing" },
  { icon: Code, label: "Code Checker", path: "/code" },
  { icon: FileText, label: "Reports", path: "/reports" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export const Sidebar = ({ collapsed }: { collapsed: boolean }) => {
  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen glass-card border-r transition-all duration-300 z-50",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center gap-3 p-4 border-b border-border/50">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
          <Shield className="w-6 h-6 text-background" />
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-primary">CyberAid</h1>
            <p className="text-xs text-muted-foreground">Security Toolkit</p>
          </div>
        )}
      </div>

      <nav className="p-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
              "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              collapsed && "justify-center"
            )}
            activeClassName="bg-primary/10 text-primary border border-primary/20 glow-primary"
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
