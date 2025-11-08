import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Code, AlertTriangle, CheckCircle, Info } from "lucide-react";
import { toast } from "sonner";

interface Vulnerability {
  line: number;
  severity: "high" | "medium" | "low";
  type: string;
  message: string;
  fix?: string;
}

const CodeChecker = () => {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [scanning, setScanning] = useState(false);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);

  const handleScan = async () => {
    setScanning(true);
    setVulnerabilities([]);

    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock vulnerabilities
    const mockVulns: Vulnerability[] = [
      {
        line: 5,
        severity: "high",
        type: "SQL Injection",
        message: "Potential SQL injection vulnerability detected. User input is directly concatenated into query.",
        fix: "Use parameterized queries or prepared statements instead."
      },
      {
        line: 12,
        severity: "medium",
        type: "XSS",
        message: "Unescaped user input in HTML output could lead to Cross-Site Scripting.",
        fix: "Sanitize user input before rendering in HTML."
      },
      {
        line: 18,
        severity: "low",
        type: "Weak Cryptography",
        message: "Using deprecated cryptographic algorithm MD5.",
        fix: "Use SHA-256 or stronger hashing algorithms."
      }
    ];

    setVulnerabilities(mockVulns);
    setScanning(false);
    toast.success(`Scan complete - ${mockVulns.length} issues found`);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "text-destructive bg-destructive/10 border-destructive/30";
      case "medium": return "text-warning bg-warning/10 border-warning/30";
      case "low": return "text-secondary bg-secondary/10 border-secondary/30";
      default: return "";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high": return <AlertTriangle className="w-4 h-4" />;
      case "medium": return <Info className="w-4 h-4" />;
      case "low": return <CheckCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Code Vulnerability Checker</h1>
        <p className="text-muted-foreground">Static analysis for security vulnerabilities in your code</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Input */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <h2 className="text-xl font-bold">Code Input</h2>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Language</label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="javascript">JavaScript</SelectItem>
                <SelectItem value="typescript">TypeScript</SelectItem>
                <SelectItem value="python">Python</SelectItem>
                <SelectItem value="java">Java</SelectItem>
                <SelectItem value="csharp">C#</SelectItem>
                <SelectItem value="php">PHP</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Code</label>
            <Textarea
              placeholder="Paste your code here..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="min-h-[400px] font-mono text-sm"
            />
          </div>

          <Button onClick={handleScan} className="w-full" disabled={!code || scanning}>
            <Code className="w-4 h-4 mr-2" />
            {scanning ? "Scanning..." : "Run Security Analysis"}
          </Button>
        </div>

        {/* Results */}
        <div className="glass-card p-6 rounded-xl space-y-4">
          <h2 className="text-xl font-bold">Analysis Results</h2>
          
          {vulnerabilities.length === 0 && !scanning && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Code className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Run an analysis to see results</p>
            </div>
          )}

          {scanning && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
              <p className="mt-4 text-muted-foreground">Analyzing code...</p>
            </div>
          )}

          {vulnerabilities.length > 0 && (
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {vulnerabilities.map((vuln, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${getSeverityColor(vuln.severity)}`}
                >
                  <div className="flex items-start gap-3 mb-2">
                    {getSeverityIcon(vuln.severity)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">{vuln.type}</span>
                        <span className="text-xs uppercase font-medium">{vuln.severity}</span>
                      </div>
                      <p className="text-sm opacity-90 mb-2">{vuln.message}</p>
                      <div className="text-xs opacity-70">Line {vuln.line}</div>
                      {vuln.fix && (
                        <div className="mt-3 pt-3 border-t border-current/20">
                          <p className="text-xs font-medium mb-1">Suggested Fix:</p>
                          <p className="text-xs opacity-90">{vuln.fix}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {vulnerabilities.length > 0 && (
            <div className="pt-4 border-t border-border/50">
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="p-2 rounded bg-destructive/10">
                  <div className="font-bold text-destructive">
                    {vulnerabilities.filter(v => v.severity === "high").length}
                  </div>
                  <div className="text-xs text-muted-foreground">High</div>
                </div>
                <div className="p-2 rounded bg-warning/10">
                  <div className="font-bold text-warning">
                    {vulnerabilities.filter(v => v.severity === "medium").length}
                  </div>
                  <div className="text-xs text-muted-foreground">Medium</div>
                </div>
                <div className="p-2 rounded bg-secondary/10">
                  <div className="font-bold text-secondary">
                    {vulnerabilities.filter(v => v.severity === "low").length}
                  </div>
                  <div className="text-xs text-muted-foreground">Low</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeChecker;
