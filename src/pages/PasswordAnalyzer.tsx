import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StrengthMeter } from "@/components/StrengthMeter";
import { Shield, Copy, RefreshCw, Save, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const PasswordAnalyzer = () => {
  const [password, setPassword] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    "Use at least 12 characters",
    "Mix uppercase and lowercase letters",
    "Include numbers and special characters",
    "Avoid common words and patterns",
    "Don't reuse passwords across sites",
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    toast.success("Password copied to clipboard");
  };

  const handleGenerate = () => {
    const length = 16;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    let newPassword = "";
    for (let i = 0; i < length; i++) {
      newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(newPassword);
    toast.success("New password generated");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Password Analyzer</h1>
        <p className="text-muted-foreground">Analyze password strength and get security recommendations</p>
      </div>

      <div className="glass-card p-6 rounded-xl space-y-6">
        {/* Password Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Password</label>
          <Textarea
            placeholder="Enter your password to analyze..."
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setShowSuggestions(true);
            }}
            className="font-mono min-h-[100px] bg-muted/30"
          />
        </div>

        {/* Strength Meter */}
        {password && <StrengthMeter password={password} />}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button onClick={handleGenerate} variant="default" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Generate Strong Password
          </Button>
          <Button onClick={handleCopy} variant="outline" className="gap-2" disabled={!password}>
            <Copy className="w-4 h-4" />
            Copy
          </Button>
          <Button variant="outline" className="gap-2" disabled={!password}>
            <Save className="w-4 h-4" />
            Save to Vault
          </Button>
        </div>

        {/* Suggestions */}
        {showSuggestions && password && (
          <div className="space-y-3 pt-4 border-t border-border/50">
            <div className="flex items-center gap-2 text-sm font-medium">
              <AlertCircle className="w-4 h-4 text-warning" />
              <span>Security Recommendations</span>
            </div>
            <div className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/30"
                >
                  <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-sm">
            <strong>Entropy:</strong> A measure of password randomness. Higher entropy means stronger security. 
            Aim for at least 60 bits for good security.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PasswordAnalyzer;
