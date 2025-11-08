import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface StrengthMeterProps {
  password: string;
  className?: string;
}

export const StrengthMeter = ({ password, className }: StrengthMeterProps) => {
  const [strength, setStrength] = useState(0);
  const [label, setLabel] = useState("No password");
  const [entropy, setEntropy] = useState(0);

  useEffect(() => {
    if (!password) {
      setStrength(0);
      setLabel("No password");
      setEntropy(0);
      return;
    }

    // Calculate entropy and strength
    let score = 0;
    const length = password.length;
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);

    // Length scoring
    if (length >= 8) score += 20;
    if (length >= 12) score += 20;
    if (length >= 16) score += 20;

    // Complexity scoring
    if (hasLower) score += 10;
    if (hasUpper) score += 10;
    if (hasNumber) score += 10;
    if (hasSpecial) score += 10;

    // Calculate entropy (simplified)
    let charsetSize = 0;
    if (hasLower) charsetSize += 26;
    if (hasUpper) charsetSize += 26;
    if (hasNumber) charsetSize += 10;
    if (hasSpecial) charsetSize += 32;

    const calculatedEntropy = Math.log2(Math.pow(charsetSize, length));
    setEntropy(Math.round(calculatedEntropy));

    setStrength(Math.min(score, 100));

    // Set label based on score
    if (score < 30) {
      setLabel("Weak");
    } else if (score < 60) {
      setLabel("Fair");
    } else if (score < 80) {
      setLabel("Strong");
    } else {
      setLabel("Very Strong");
    }
  }, [password]);

  const getColor = () => {
    if (strength < 30) return "bg-destructive";
    if (strength < 60) return "bg-warning";
    if (strength < 80) return "bg-secondary";
    return "bg-success";
  };

  const getGlow = () => {
    if (strength < 30) return "shadow-[0_0_20px_hsl(var(--destructive)/0.3)]";
    if (strength < 60) return "shadow-[0_0_20px_hsl(var(--warning)/0.3)]";
    if (strength < 80) return "shadow-[0_0_20px_hsl(var(--secondary)/0.3)]";
    return "shadow-[0_0_20px_hsl(var(--success)/0.3)]";
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Password Strength</span>
        <span className="font-medium">{label}</span>
      </div>
      
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full transition-all duration-500 ease-out rounded-full",
            getColor(),
            getGlow()
          )}
          style={{ width: `${strength}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Entropy: {entropy} bits</span>
        <span>{strength}%</span>
      </div>
    </div>
  );
};
