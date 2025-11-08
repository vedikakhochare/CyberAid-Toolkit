import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  variant?: "primary" | "secondary" | "success" | "warning";
}

export const StatCard = ({ icon: Icon, label, value, trend, trendUp, variant = "primary" }: StatCardProps) => {
  const variantStyles = {
    primary: "from-primary/20 to-primary/5 border-primary/20",
    secondary: "from-secondary/20 to-secondary/5 border-secondary/20",
    success: "from-success/20 to-success/5 border-success/20",
    warning: "from-warning/20 to-warning/5 border-warning/20",
  };

  return (
    <div className={cn("glass-card p-6 rounded-xl bg-gradient-to-br border", variantStyles[variant])}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <h3 className="text-3xl font-bold mb-2">{value}</h3>
          {trend && (
            <p className={cn("text-xs font-medium", trendUp ? "text-success" : "text-destructive")}>
              {trend}
            </p>
          )}
        </div>
        <div className={cn(
          "p-3 rounded-lg",
          variant === "primary" && "bg-primary/20",
          variant === "secondary" && "bg-secondary/20",
          variant === "success" && "bg-success/20",
          variant === "warning" && "bg-warning/20"
        )}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};
