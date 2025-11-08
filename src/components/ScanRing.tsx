import { cn } from "@/lib/utils";

interface ScanRingProps {
  status: "idle" | "scanning" | "success" | "error";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const ScanRing = ({ status, size = "md", className }: ScanRingProps) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-20 h-20",
    lg: "w-32 h-32",
  };

  const getColor = () => {
    switch (status) {
      case "scanning":
        return "stroke-primary";
      case "success":
        return "stroke-success";
      case "error":
        return "stroke-destructive";
      default:
        return "stroke-muted";
    }
  };

  const getGlow = () => {
    switch (status) {
      case "scanning":
        return "drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)]";
      case "success":
        return "drop-shadow-[0_0_20px_hsl(var(--success)/0.5)]";
      case "error":
        return "drop-shadow-[0_0_20px_hsl(var(--destructive)/0.5)]";
      default:
        return "";
    }
  };

  return (
    <div className={cn("relative", sizeClasses[size], className)}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        {/* Background circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-muted/20"
        />
        
        {/* Animated circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          className={cn(getColor(), getGlow())}
          strokeDasharray="283"
          strokeDashoffset={status === "scanning" ? "70" : status === "idle" ? "283" : "0"}
          style={{
            transition: status === "scanning" ? "none" : "stroke-dashoffset 0.5s ease-in-out",
            animation: status === "scanning" ? "scan-rotate 1.5s linear infinite" : "none",
          }}
        />
      </svg>

      {status === "scanning" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
        </div>
      )}
    </div>
  );
};
