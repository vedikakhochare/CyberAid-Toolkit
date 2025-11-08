import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, CheckCircle, Shield, ExternalLink, Flag } from "lucide-react";
import { ScanRing } from "@/components/ScanRing";
import { toast } from "sonner";

type VerdictType = "safe" | "suspicious" | "malicious" | null;

const PhishingDetector = () => {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [verdict, setVerdict] = useState<VerdictType>(null);
  const [indicators, setIndicators] = useState<string[]>([]);

  const handleScan = async () => {
    setScanning(true);
    setVerdict(null);
    setIndicators([]);

    // Mock scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock verdict logic
    const isSuspicious = url.includes("free") || url.includes("login") || url.length < 10;
    const isMalicious = url.includes("phish") || url.includes("scam");

    if (isMalicious) {
      setVerdict("malicious");
      setIndicators([
        "Domain registered recently (< 30 days)",
        "Homograph attack detected (lookalike characters)",
        "No valid SSL certificate",
        "Domain reputation: blacklisted",
        "Suspicious URL structure"
      ]);
    } else if (isSuspicious) {
      setVerdict("suspicious");
      setIndicators([
        "Domain age is less than 6 months",
        "Unusual TLD (.xyz, .tk, etc.)",
        "URL contains suspicious keywords"
      ]);
    } else {
      setVerdict("safe");
      setIndicators([
        "Domain has valid SSL certificate",
        "Domain age: 5+ years",
        "Clean domain reputation",
        "No phishing indicators found"
      ]);
    }

    setScanning(false);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Phishing URL Detector</h1>
        <p className="text-muted-foreground">Analyze URLs for phishing and malicious content</p>
      </div>

      {/* URL Input */}
      <div className="glass-card p-6 rounded-xl space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">URL to Analyze</label>
          <div className="flex gap-3">
            <Input
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleScan} disabled={!url || scanning}>
              {scanning ? "Scanning..." : "Scan URL"}
            </Button>
          </div>
        </div>
      </div>

      {/* Scanning Animation */}
      {scanning && (
        <div className="glass-card p-12 rounded-xl flex flex-col items-center justify-center">
          <ScanRing status="scanning" size="lg" />
          <p className="mt-4 text-muted-foreground">Analyzing URL security...</p>
        </div>
      )}

      {/* Verdict Card */}
      {!scanning && verdict && (
        <div className={`glass-card p-6 rounded-xl border-2 ${
          verdict === "safe" ? "border-success/50 bg-success/5" :
          verdict === "suspicious" ? "border-warning/50 bg-warning/5" :
          "border-destructive/50 bg-destructive/5"
        }`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-lg ${
              verdict === "safe" ? "bg-success/20" :
              verdict === "suspicious" ? "bg-warning/20" :
              "bg-destructive/20"
            }`}>
              {verdict === "safe" ? (
                <CheckCircle className="w-8 h-8 text-success" />
              ) : verdict === "suspicious" ? (
                <AlertTriangle className="w-8 h-8 text-warning" />
              ) : (
                <Shield className="w-8 h-8 text-destructive" />
              )}
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2">
                {verdict === "safe" ? "Safe URL" :
                 verdict === "suspicious" ? "Suspicious URL" :
                 "Malicious URL Detected"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {verdict === "safe" ? "This URL appears to be legitimate and safe to visit." :
                 verdict === "suspicious" ? "This URL shows some suspicious indicators. Proceed with caution." :
                 "This URL is likely malicious. Do not visit or enter any information."}
              </p>

              <div className="space-y-2">
                <h4 className="text-sm font-medium">Security Indicators:</h4>
                {indicators.map((indicator, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <Shield className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                    <span className="text-muted-foreground">{indicator}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  View Full Report
                </Button>
                {verdict !== "safe" && (
                  <Button variant="outline" size="sm" className="gap-2">
                    <Flag className="w-4 h-4" />
                    Report URL
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info */}
      <div className="glass-card p-4 rounded-xl">
        <p className="text-sm text-muted-foreground">
          <strong>How it works:</strong> Our detector analyzes URL structure, domain age, SSL certificates, 
          and checks against known phishing databases to identify potential threats.
        </p>
      </div>
    </div>
  );
};

export default PhishingDetector;
